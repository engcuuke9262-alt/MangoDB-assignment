const express = require('express');
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv');
const customerRoutes = require('./routes/Customer');

dotenv.config();
const app = express();
app.use(express.json());

// Serve static frontend files (HTML, CSS, JS)
app.use(express.static('public'));

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3000;

async function initDbAndStart() {
  const client = new MongoClient(MONGO_URI);
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('customerDB');
    const customersCollection = db.collection('customers');

    // Make the collection available to routes via app.locals
    app.locals.customers = customersCollection;

    // Mount customer routes
    app.use('/customers', customerRoutes);

    // Start server after DB is ready
    startServer(DEFAULT_PORT);
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

function startServer(port, retries = 10) {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.error(`⚠️ Port ${port} in use, trying port ${port + 1}...`);
      try { server.close(); } catch (e) {}
      if (retries > 0) {
        startServer(port + 1, retries - 1);
      } else {
        console.error('❌ No available ports found. Exiting.');
        process.exit(1);
      }
    } else {
      console.error('❌ Server error:', err);
    }
  });
}

// Start everything
initDbAndStart();