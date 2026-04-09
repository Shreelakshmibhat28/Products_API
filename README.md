# Product API - Application

A simple Express.js REST API for managing products with pagination support.

## Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

Start the server with:
```bash
node app.js
```

The server will run on `http://localhost:3010`

## API Endpoints

### GET /products
Get paginated list of products.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 1)

**Example Response:**
```json
{
  "page": 1,
  "limit": 1,
  "totalProducts": 3,
  "totalPages": 3,
  "data": [
    {
      "id": 1,
      "name": "Product 1"
    }
  ]
}
```

### GET /products/:id
Get a specific product by ID.

**Example Response:**
```json
{
  "id": 1,
  "name": "Product 1"
}
```

### POST /products
Create a new product.

**Request Body:**
```json
{
  "name": "Product Name"
}
```

**Example Response:**
```json
{
  "id": 4,
  "name": "Product Name"
}
```

### PUT /products/:id
Update an existing product.

**Request Body:**
```json
{
  "name": "Updated Product Name"
}
```

**Example Response:**
```json
{
  "id": 1,
  "name": "Updated Product Name"
}
```

### DELETE /products/:id
Delete a product by ID.

**Example Response:**
```json
{
  "id": 1,
  "name": "Product 1"
}
```

## Testing with Postman

### Prerequisites
- Start the server: `node app.js`
- Open Postman and create a new collection called "Product API"

### 1. Test Pagination (GET /products)
- **Method:** GET
- **URL:** `http://localhost:3010/products?page=1&limit=2`
- Click **Send**
- **Expected:** JSON with page 1, limit 2, showing first 2 products

### 2. Test Create Product (POST /products)
- **Method:** POST
- **URL:** `http://localhost:3010/products`
- **Body:**
  - Select **raw**
  - Select **JSON** from dropdown
  - Enter:
    ```json
    {
      "name": "Product 4"
    }
    ```
- Click **Send**
- **Expected:** JSON response with new product (ID: 4)

### 3. Test Get Single Product (GET /products/:id)
- **Method:** GET
- **URL:** `http://localhost:3010/products/4`
- Click **Send**
- **Expected:** JSON with the product you just created

### 4. Test Update Product (PUT /products/:id)
- **Method:** PUT
- **URL:** `http://localhost:3010/products/4`
- **Body:**
  - Select **raw**
  - Select **JSON**
  - Enter:
    ```json
    {
      "name": "Updated Product 4"
    }
    ```
- Click **Send**
- **Expected:** JSON with updated product

### 5. Test Delete Product (DELETE /products/:id)
- **Method:** DELETE
- **URL:** `http://localhost:3010/products/4`
- Click **Send**
- **Expected:** JSON with the deleted product

### 6. Test Error Handling
- Try GET /products/999 (non-existent ID)
- **Expected:** 404 error with "Product not found"

## Notes
- The API uses in-memory storage, so data will reset when the server restarts
- Product IDs are auto-generated sequentially
- Error responses return status 404 with message "Product not found" for invalid IDs

## Dependencies
- Express.js v5.2.1