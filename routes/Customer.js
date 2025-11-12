const express = require('express');
const { ObjectId } = require('mongodb');
const router = express.Router();

// Helper to get collection from app.locals
function customersCollection(req) {
  return req.app.locals.customers;
}

// POST - Add new customer
router.post('/customers', async (req, res) => {
  try {
    const collection = customersCollection(req);
    const result = await collection.insertOne(req.body);
    const inserted = await collection.findOne({ _id: result.insertedId });
    res.status(201).json(inserted);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET - Get all customers
router.get('/customers', async (req, res) => {
  try {
    const collection = customersCollection(req);
    const customers = await collection.find().toArray();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT - Update customer
router.put('/:id', async (req, res) => {
  try {
    const collection = customersCollection(req);
    const id = req.params.id;
    const _id = new ObjectId(id);
    await collection.updateOne({ _id }, { $set: req.body });
    const updated = await collection.findOne({ _id });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE - Remove customer
router.delete('/:id', async (req, res) => {
  try {
    const collection = customersCollection(req);
    const id = req.params.id;
    const _id = new ObjectId(id);
    await collection.deleteOne({ _id });
    res.json({ message: 'Customer deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;