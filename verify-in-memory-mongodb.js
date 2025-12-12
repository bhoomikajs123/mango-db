// Script to verify in-memory MongoDB functionality
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function testInMemoryMongoDB() {
  console.log('Testing in-memory MongoDB...');
  
  try {
    // Start in-memory MongoDB server
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    
    console.log('✅ In-memory MongoDB server started');
    console.log('Connection URI:', uri);
    
    // Connect to the in-memory database
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('✅ Connected to in-memory MongoDB');
    
    // Create a test schema and model
    const testSchema = new mongoose.Schema({
      name: String,
      value: Number,
      createdAt: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    // Test CRUD operations
    // 1. Create
    const testDoc = new TestModel({ name: 'Test Document', value: 42 });
    const savedDoc = await testDoc.save();
    console.log('✅ Created document:', savedDoc._id);
    
    // 2. Read
    const foundDoc = await TestModel.findById(savedDoc._id);
    console.log('✅ Retrieved document:', foundDoc.name, foundDoc.value);
    
    // 3. Update
    const updatedDoc = await TestModel.findByIdAndUpdate(
      savedDoc._id, 
      { value: 100 }, 
      { new: true }
    );
    console.log('✅ Updated document:', updatedDoc.value);
    
    // 4. Delete
    const deletedDoc = await TestModel.findByIdAndDelete(savedDoc._id);
    console.log('✅ Deleted document:', deletedDoc.name);
    
    // Clean up
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongod.stop();
    
    console.log('✅ All tests passed! In-memory MongoDB is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testInMemoryMongoDB();