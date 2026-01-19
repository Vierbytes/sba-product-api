# Sample API Test Requests

This file contains sample requests you can use to test the API with Postman or curl.

## 1. Create Products (POST /api/products)

### Product 1 - Wireless Headphones
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Headphones",
    "description": "High-quality Bluetooth headphones with noise cancellation",
    "price": 99.99,
    "category": "Electronics",
    "inStock": true,
    "tags": ["audio", "wireless", "bluetooth"]
  }'
```

### Product 2 - Running Shoes
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Running Shoes",
    "description": "Comfortable running shoes for long distance",
    "price": 79.99,
    "category": "Sports",
    "inStock": true,
    "tags": ["footwear", "running", "sports"]
  }'
```

### Product 3 - Coffee Maker
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Coffee Maker",
    "description": "Programmable coffee maker with timer",
    "price": 49.99,
    "category": "Home",
    "inStock": true,
    "tags": ["kitchen", "appliances"]
  }'
```

### Product 4 - Laptop Backpack
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop Backpack",
    "description": "Durable backpack with padded laptop compartment",
    "price": 45.00,
    "category": "Accessories",
    "inStock": false,
    "tags": ["bags", "travel", "laptop"]
  }'
```

### Product 5 - Desk Lamp
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LED Desk Lamp",
    "description": "Adjustable LED desk lamp with USB charging port",
    "price": 35.50,
    "category": "Home",
    "inStock": true,
    "tags": ["lighting", "office", "LED"]
  }'
```

---

## 2. Get Single Product (GET /api/products/:id)

```bash
# Replace {product_id} with an actual product ID
curl -X GET http://localhost:3000/api/products/{product_id}
```

---

## 3. Update Product (PUT /api/products/:id)

### Update price and stock status
```bash
# Replace {product_id} with an actual product ID
curl -X PUT http://localhost:3000/api/products/{product_id} \
  -H "Content-Type: application/json" \
  -d '{
    "price": 89.99,
    "inStock": false
  }'
```

---

## 4. Delete Product (DELETE /api/products/:id)

```bash
# Replace {product_id} with an actual product ID
curl -X DELETE http://localhost:3000/api/products/{product_id}
```

---

## 5. Get All Products with Filtering, Sorting, and Pagination

### Get all products (default pagination)
```bash
curl -X GET http://localhost:3000/api/products
```

### Filter by category
```bash
curl -X GET "http://localhost:3000/api/products?category=Electronics"
```

### Filter by price range
```bash
curl -X GET "http://localhost:3000/api/products?minPrice=40&maxPrice=100"
```

### Sort by price ascending
```bash
curl -X GET "http://localhost:3000/api/products?sortBy=price_asc"
```

### Sort by price descending
```bash
curl -X GET "http://localhost:3000/api/products?sortBy=price_desc"
```

### Combine filters and sorting
```bash
curl -X GET "http://localhost:3000/api/products?category=Home&minPrice=30&sortBy=price_asc"
```

### Pagination - page 2 with 3 items per page
```bash
curl -X GET "http://localhost:3000/api/products?page=2&limit=3"
```

### All features combined
```bash
curl -X GET "http://localhost:3000/api/products?category=Electronics&minPrice=50&maxPrice=200&sortBy=price_desc&page=1&limit=5"
```

---

## 6. Test Error Cases

### Invalid product (missing required fields)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product"
  }'
```
Expected: 400 Bad Request with validation errors

### Invalid price (negative number)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "description": "A test",
    "price": -10,
    "category": "Test"
  }'
```
Expected: 400 Bad Request with price validation error

### Get non-existent product
```bash
curl -X GET http://localhost:3000/api/products/000000000000000000000000
```
Expected: 404 Not Found

### Invalid product ID format
```bash
curl -X GET http://localhost:3000/api/products/invalid-id
```
Expected: 404 Not Found

---

## Notes

- Replace `{product_id}` with actual MongoDB ObjectId from created products
- Make sure the server is running on port 3000
- All requests use JSON format
- Save product IDs from POST responses to use in GET, PUT, and DELETE requests
