// This file handles connecting to MongoDB
// I learned that it's better to separate database connection logic from the main server file

const mongoose = require('mongoose');

// This function connects to MongoDB using the URI from .env
const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise, so I use await
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    // If connection fails, log the error and exit the process
    // process.exit(1) stops the app if we can't connect to the database
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
