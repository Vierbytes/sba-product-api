// This file defines the Product schema and model
// I learned that schemas define the structure of documents in MongoDB

const mongoose = require('mongoose');

// Create the Product schema with all required fields
const productSchema = new mongoose.Schema({
  // name is required and must be a string
  name: {
    type: String,
    required: [true, 'Product name is required']
  },

  // description is required
  description: {
    type: String,
    required: [true, 'Product description is required']
  },

  // price must be a number greater than 0
  // I learned that the validate function lets me add custom validation logic
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    validate: {
      validator: function(value) {
        return value > 0;
      },
      message: 'Price must be greater than 0'
    }
  },

  // category is required
  category: {
    type: String,
    required: [true, 'Product category is required']
  },

  // inStock is a boolean that defaults to true
  // This means if we don't provide it when creating a product, it will be true
  inStock: {
    type: Boolean,
    default: true
  },

  // tags is an array of strings
  // The square brackets [] mean it can hold multiple string values
  tags: {
    type: [String],
    default: []
  },

  // createdAt automatically sets to current date/time
  // Date.now is a function that returns the current timestamp
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create the model from the schema
// The first argument 'Product' is the model name
// MongoDB will create a collection called 'products' (lowercase and plural)
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
