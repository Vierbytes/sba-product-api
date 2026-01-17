// This is the main entry point for the application
// I learned that server.js is where we set up Express and start the server

// Load environment variables first
// This must be at the top so other files can access process.env
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/connection');
const productRoutes = require('./routes/productRoutes');

// Create the Express application
const app = express();

// Get port from environment variable or use 3000 as default
const PORT = process.env.PORT || 3000;

// ========================================
// MIDDLEWARE
// ========================================
// express.json() parses incoming JSON data from requests
// I learned this is necessary for POST and PUT requests to work
app.use(express.json());

// ========================================
// ROUTES
// ========================================
// Mount the product routes at /api/products
// This means all routes in productRoutes will start with /api/products
app.use('/api/products', productRoutes);

// Basic route for testing if server is running
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Zenith Product API',
    endpoints: {
      'POST /api/products': 'Create a new product',
      'GET /api/products/:id': 'Get a product by ID',
      'PUT /api/products/:id': 'Update a product by ID',
      'DELETE /api/products/:id': 'Delete a product by ID',
      'GET /api/products': 'Get all products with filtering, sorting, and pagination'
    }
  });
});

// ========================================
// START SERVER
// ========================================
// Connect to database first, then start the server
// I learned it's better to ensure DB connection before accepting requests
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start listening for requests
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();
