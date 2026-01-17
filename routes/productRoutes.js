// This file contains all the routes for product operations
// I learned that separating routes from server.js keeps code organized

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// ========================================
// GET /api/products - Get all products with advanced querying
// ========================================
// This endpoint supports filtering, sorting, and pagination
// This was the trickiest part - I had to figure out how to combine all the query features
// IMPORTANT: This route must come BEFORE the /:id route
// Otherwise Express will treat query params as an ID
router.get('/', async (req, res) => {
  try {
    // Extract query parameters from the request
    // I learned that req.query contains URL parameters like ?category=electronics
    const { category, minPrice, maxPrice, sortBy, page = 1, limit = 10 } = req.query;

    // Build the filter object based on query parameters
    const filter = {};

    // If category is provided, add it to the filter
    if (category) {
      filter.category = category;
    }

    // If price filters are provided, create a price range query
    // I learned that $gte means "greater than or equal" and $lte means "less than or equal"
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // Set up sorting
    // I had to figure out how to convert "price_asc" into MongoDB sort syntax
    let sort = {};
    if (sortBy) {
      // Split sortBy into field and direction (e.g., "price_asc" -> ["price", "asc"])
      const [field, order] = sortBy.split('_');
      // MongoDB uses 1 for ascending and -1 for descending
      sort[field] = order === 'asc' ? 1 : -1;
    }

    // Calculate pagination values
    // parseInt converts string to number, and I use base 10
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Execute the query with all the filters, sorting, and pagination
    // I learned to chain these methods together
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    // Get total count for pagination info
    // This tells us how many products match our filter
    const total = await Product.countDocuments(filter);

    // Return products with pagination metadata
    // This helps the frontend know how many pages there are
    res.json({
      products,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalProducts: total,
        productsPerPage: limitNum
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ========================================
// POST /api/products - Create a new product
// ========================================
// This endpoint creates a new product in the database
router.post('/', async (req, res) => {
  try {
    // Create a new product using the data from the request body
    const product = new Product(req.body);

    // Save the product to the database
    // I learned that .save() returns a promise with the saved document
    await product.save();

    // Return 201 status (Created) with the new product
    res.status(201).json(product);
  } catch (error) {
    // If there's a validation error, return 400 (Bad Request)
    // I learned that error.name identifies the type of error
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.errors
      });
    }

    // For other errors, return 500 (Internal Server Error)
    res.status(500).json({ message: error.message });
  }
});

// ========================================
// GET /api/products/:id - Get a single product by ID
// ========================================
// This endpoint retrieves one product using its unique ID
router.get('/:id', async (req, res) => {
  try {
    // findById searches for a product with the given ID
    const product = await Product.findById(req.params.id);

    // If no product is found, return 404 (Not Found)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Return the product data
    res.json(product);
  } catch (error) {
    // If the ID format is invalid, return 404
    // I learned that CastError happens when the ID isn't a valid MongoDB ObjectId
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(500).json({ message: error.message });
  }
});

// ========================================
// PUT /api/products/:id - Update a product
// ========================================
// This endpoint updates an existing product
router.put('/:id', async (req, res) => {
  try {
    // findByIdAndUpdate finds and updates the product in one operation
    // { new: true } makes it return the updated product instead of the old one
    // { runValidators: true } ensures our schema validations still apply
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    // If product doesn't exist, return 404
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Return the updated product
    res.json(product);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.errors
      });
    }
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(500).json({ message: error.message });
  }
});

// ========================================
// DELETE /api/products/:id - Delete a product
// ========================================
// This endpoint removes a product from the database
router.delete('/:id', async (req, res) => {
  try {
    // findByIdAndDelete finds and removes the product
    const product = await Product.findByIdAndDelete(req.params.id);

    // If product doesn't exist, return 404
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Return success message with deleted product data
    res.json({
      message: 'Product deleted successfully',
      product
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
