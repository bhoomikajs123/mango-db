const mongoose = require('mongoose');
require('dotenv').config();

console.log('Checking MongoDB connection...');

// Try to connect to MongoDB
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp';
console.log('Using connection string:', mongoURI);

mongoose.connect(mongoURI, {
  serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
})
.then(() => {
  console.log('✅ Successfully connected to MongoDB');
  mongoose.connection.close();
  process.exit(0);
})
.catch(err => {
  console.error('❌ Failed to connect to MongoDB:', err.message);
  
  if (err.name === 'MongoServerSelectionError') {
    console.log('\n🔧 Troubleshooting steps:');
    console.log('1. Ensure MongoDB is installed and running on your system');
    console.log('2. Check if MongoDB service is started (services.msc)');
    console.log('3. Alternative: Use MongoDB Atlas (cloud database)');
    console.log('   - Sign up at https://www.mongodb.com/cloud/atlas');
    console.log('   - Update your .env file with the Atlas connection string');
  }
  
  process.exit(1);
});