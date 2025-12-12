// Test MongoDB connection directly
const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    
    // Try to connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp';
    console.log('Connecting to:', mongoURI);
    
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // 5 second timeout
    });
    
    console.log('✅ Successfully connected to MongoDB');
    
    // Test creating a simple document
    const testSchema = new mongoose.Schema({
      name: String,
      createdAt: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    // Create a test document
    const testDoc = new TestModel({ name: 'Connection Test' });
    await testDoc.save();
    console.log('✅ Successfully saved test document');
    
    // Retrieve the document
    const retrievedDoc = await TestModel.findOne({ name: 'Connection Test' });
    console.log('✅ Successfully retrieved test document:', retrievedDoc.name);
    
    // Clean up
    await TestModel.deleteMany({ name: 'Connection Test' });
    console.log('✅ Cleaned up test documents');
    
    await mongoose.connection.close();
    console.log('✅ Disconnected from MongoDB');
    
  } catch (error) {
    console.error('❌ MongoDB connection test failed:', error.message);
    
    if (error.name === 'MongoServerSelectionError') {
      console.log('\n🔧 Troubleshooting steps:');
      console.log('1. Ensure MongoDB is installed and running');
      console.log('2. Check if MongoDB service is started (services.msc)');
      console.log('3. Consider using MongoDB Atlas (cloud database)');
      console.log('4. Your application is configured to use in-memory MongoDB as fallback');
    }
  }
}

testConnection();