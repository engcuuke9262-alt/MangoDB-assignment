const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('somali_literature');
    const poets = db.collection('poets');

    // ==============================
    // INSERT MANY (CREATE)
    // ==============================
    const insertResult = await poets.insertMany([
      { name: 'Hadraawi', birthYear: 1943, famousWork: 'Daba Huwan' },
      { name: 'Gaariye', birthYear: 1949, famousWork: 'Hagarlaawe' },
      { name: 'Timacadde', birthYear: 1920, famousWork: 'Calanka' },
      { name: 'Aadan Carab', birthYear: 1956, famousWork: 'Dhaayaha Maansada' },
      { name: 'Faarax Nuur', birthYear: 1890, famousWork: 'Ninkii Dhoof' },
      { name: 'Sayid Maxamed Cabdulle Xasan', birthYear: 1856, famousWork: 'Dardaaran' },
      { name: 'Khadra Dahir Cige', birthYear: 1960, famousWork: 'Heesaha Jacaylka' },
      { name: 'Abwaan Cali Sugulle', birthYear: 1930, famousWork: 'Baladweyne' },
      { name: 'Cali Dhuux', birthYear: 1895, famousWork: 'Hadalka Waa Geed' },
      { name: 'Salaan Carrabey', birthYear: 1897, famousWork: 'Soomaalinimo' },
    ]);
    console.log(`🟢 Inserted ${insertResult.insertedCount} poets`);

    // ==============================
    // READ ALL (FIND)
    // ==============================
    const allPoets = await poets.find().toArray();
    console.log('📘 All Somali Poets:');
    console.table(allPoets);

    // ==============================
    // UPDATE ONE
    // ==============================
    const updateResult = await poets.updateOne(
      { name: 'Hadraawi' },
      { $set: { famousWork: 'Siinley' } }
    );
    console.log(`🟡 Modified ${updateResult.modifiedCount} document`);

    // ==============================
    // UPDATE MANY
    // ==============================
    const updateManyResult = await poets.updateMany(
      { birthYear: { $lt: 1900 } },
      { $set: { era: 'Classical' } }
    );
    console.log(`🟡 Modified ${updateManyResult.modifiedCount} documents`);

    // ==============================
    // DELETE ONE
    // ==============================
    const deleteOneResult = await poets.deleteOne({ name: 'Aadan Carab' });
    console.log(`🔴 Deleted ${deleteOneResult.deletedCount} document`);

    // ==============================
    // DELETE MANY
    // ==============================
    const deleteManyResult = await poets.deleteMany({ birthYear: { $lt: 1900 } });
    console.log(`🔴 Deleted ${deleteManyResult.deletedCount} documents`);

    // ==============================
    // READ AGAIN AFTER UPDATES/DELETES
    // ==============================
    const updatedPoets = await poets.find().toArray();
    console.log('📘 Poets After Update/Delete:');
    console.table(updatedPoets);

  } catch (err) {
    console.error('❌ Error:', err);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
