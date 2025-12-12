const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp');
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    console.log('\n⚠️  MongoDB connection failed! Trying in-memory MongoDB for development...');
    
    // Fallback to in-memory MongoDB for development
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      const conn = await mongoose.connect(uri);
      console.log('✅ Connected to in-memory MongoDB for development');
    } catch (memErr) {
      console.error('Failed to start in-memory MongoDB:', memErr);
      console.log('\n🔧 Troubleshooting steps:');
      console.log('   - For local installation: Install MongoDB and start the service');
      console.log('   - For cloud database: Update .env file with MongoDB Atlas connection string');
      console.log('   - See MONGODB_SETUP.md for detailed instructions\n');
      process.exit(1);
    }
  }
};

connectDB();

// Routes
const userRoutes = require('./routes/users');
const taskRoutes = require('./routes/tasks');
const menuRoutes = require('./routes/menu');
app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);
app.use('/menu', menuRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});