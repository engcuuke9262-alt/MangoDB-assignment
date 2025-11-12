const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('university');
    const students = db.collection('students');

    // ==============================
    // INSERT MANY (CREATE)
    // ==============================
    const insertResult = await students.insertMany([
      { name: 'Ali', age: 33, department: 'Networking' },
      { name: 'Amina', age: 25, department: 'Software Engineering' },
      { name: 'Hassan', age: 29, department: 'Database' },
      { name: 'Sara', age: 31, department: 'Information Systems' },
      { name: 'Ahmed', age: 27, department: 'Computer Science' },
      { name: 'Fatima', age: 26, department: 'Artificial Intelligence' },
      { name: 'Mohammed', age: 30, department: 'Cybersecurity' },
      { name: 'Nour', age: 28, department: 'Computer Engineering' },
      { name: 'Khaled', age: 32, department: 'Computer Science' },
      { name: 'Lina', age: 24, department: 'Software Engineering' },
      { name: 'Omar', age: 29, department: 'Networking' },
      { name: 'Rania', age: 31, department: 'Database' },
      { name: 'Tarek', age: 27, department: 'Information Systems' },
      { name: 'Yasmin', age: 26, department: 'Artificial Intelligence' },
      
    ]);
    console.log(`🟢 Inserted ${insertResult.insertedCount} documents`);

    // ==============================
    // READ ALL (FIND)
    // ==============================
    const allStudents = await students.find().toArray();
    console.log('📘 All Students:');
    console.table(allStudents);

    // ==============================
    // UPDATE ONE
    // ==============================
    const updateResult = await students.updateOne(
      { name: 'Ali' },
      { $set: { age: 35, department: 'Cybersecurity' } }
    );
    console.log(`🟡 Modified ${updateResult.modifiedCount} document`);

    // ==============================
    // UPDATE MANY
    // ==============================
    const updateManyResult = await students.updateMany(
      { department: 'Database' },
      { $set: { department: 'Data Science' } }
    );
    console.log(`🟡 Modified ${updateManyResult.modifiedCount} documents`);

    // ==============================
    // DELETE ONE
    // ==============================
    const deleteOneResult = await students.deleteOne({ name: 'Amina' });
    console.log(`🔴 Deleted ${deleteOneResult.deletedCount} document`);

    // ==============================
    // DELETE MANY
    // ==============================
    const deleteManyResult = await students.deleteMany({ age: { $lt: 30 } });
    console.log(`🔴 Deleted ${deleteManyResult.deletedCount} documents`);

    // ==============================
    // READ AGAIN AFTER UPDATES/DELETES
    // My Name is Mohamed Dahir Abdullahi
    // ID is C1220116
    // Class is CA222
    // ==============================
    const updatedStudents = await students.find().toArray();
    console.log('📘 Students After Update/Delete:');
    console.table(updatedStudents);

  } catch (err) {
    console.error('❌ Error:', err);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();