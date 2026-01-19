# Zenith Product API

A RESTful API for managing product inventory for an e-commerce platform.

## Features

- Create, read, update, and delete products
- Advanced product querying with filtering, sorting, and pagination
- Input validation and error handling
- MongoDB database integration


## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
The `.env` file is already configured with MongoDB Atlas connection:
```
MONGO_URI=mongodb+srv://[username]:[password]@cluster0.rsmbonp.mongodb.net/product?appName=Cluster0
PORT=3000
```
Note: The database connection is set up to use MongoDB Atlas (cloud), so you don't need to run a local MongoDB instance.

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Create a Product
**POST** `/api/products`

Request body:
```json
{
  "name": "Wireless Headphones",
  "description": "High-quality Bluetooth headphones with noise cancellation",
  "price": 99.99,
  "category": "Electronics",
  "inStock": true,
  "tags": ["audio", "wireless", "bluetooth"]
}
```

Response (201 Created):
```json
{
  "_id": "...",
  "name": "Wireless Headphones",
  "description": "High-quality Bluetooth headphones with noise cancellation",
  "price": 99.99,
  "category": "Electronics",
  "inStock": true,
  "tags": ["audio", "wireless", "bluetooth"],
  "createdAt": "2024-01-19T12:00:00.000Z"
}
```

### Get a Single Product
**GET** `/api/products/:id`

Response (200 OK):
```json
{
  "_id": "...",
  "name": "Wireless Headphones",
  "description": "High-quality Bluetooth headphones with noise cancellation",
  "price": 99.99,
  "category": "Electronics",
  "inStock": true,
  "tags": ["audio", "wireless", "bluetooth"],
  "createdAt": "2024-01-19T12:00:00.000Z"
}
```

### Update a Product
**PUT** `/api/products/:id`

Request body (partial updates allowed):
```json
{
  "price": 89.99,
  "inStock": false
}
```

Response (200 OK) - returns the updated product

### Delete a Product
**DELETE** `/api/products/:id`

Response (200 OK):
```json
{
  "message": "Product deleted successfully",
  "product": { ... }
}
```

### Get All Products with Filtering, Sorting, and Pagination
**GET** `/api/products`

Query parameters:
- `category` - Filter by category
- `minPrice` - Filter products with price >= minPrice
- `maxPrice` - Filter products with price <= maxPrice
- `sortBy` - Sort results (e.g., `price_asc`, `price_desc`, `name_asc`)
- `page` - Page number (default: 1)
- `limit` - Products per page (default: 10)

Example requests:
```
GET /api/products?category=Electronics
GET /api/products?minPrice=50&maxPrice=200
GET /api/products?sortBy=price_asc&page=2&limit=5
GET /api/products?category=Electronics&minPrice=50&sortBy=price_desc
```

Response (200 OK):
```json
{
  "products": [ ... ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalProducts": 47,
    "productsPerPage": 10
  }
}
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

Validation error example:
```json
{
  "message": "Validation failed",
  "errors": {
    "price": {
      "message": "Price must be greater than 0"
    }
  }
}
```

## Project Structure

```
sba/
├── config/
│   └── connection.js      # Database connection setup
├── models/
│   └── Product.js         # Product schema and model
├── routes/
│   └── productRoutes.js   # API route handlers
├── .env                   # Environment variables
├── .gitignore            # Git ignore rules
├── package.json          # Project dependencies
├── server.js             # Main application file
└── README.md             # This file
```

## Testing with Postman or Insomnia

1. Import or create a new collection
2. Test each endpoint:
   - Create a few products using POST
   - Retrieve them using GET with the ID
   - Update products using PUT
   - Test filtering with query parameters
   - Test pagination
   - Delete products using DELETE
   - Test error cases (invalid data, non-existent IDs)

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
