# 🔌 API Endpoints Documentation

## Base URL
```
http://localhost:3000
```

---

## 📊 Available Endpoints

### 1️⃣ Get All Products
**GET** `/`
- **Description**: Get list of all products
- **Query Parameters**:
  - `search` (optional): Search term for product name
- **Response**: HTML page with product list
- **Example**: `GET / `
- **Search Example**: `GET /?search=laptop`

---

### 2️⃣ Get Add Product Form
**GET** `/add`
- **Description**: Display add product form
- **Response**: HTML form page
- **Example**: `GET /add`

---

### 3️⃣ Create Product
**POST** `/add`
- **Description**: Create new product with optional image upload
- **Content-Type**: `multipart/form-data`
- **Request Body**:
  ```
  name: string (required)
  price: number (required, > 0)
  unit_in_stock: number (required, >= 0)
  image: file (optional, max 5MB, formats: JPEG, PNG, GIF, WEBP)
  ```
- **Validation**:
  - Name cannot be empty
  - Price must be positive
  - Unit in stock must be non-negative
  - Image max 5MB
- **Response**: Redirect to `/` with success message
- **Error Response**: Redisplay form with error message

**Example cURL**:
```bash
curl -X POST http://localhost:3000/add \
  -F "name=Laptop Dell" \
  -F "price=1299.99" \
  -F "unit_in_stock=5" \
  -F "image=@/path/to/image.jpg"
```

---

### 4️⃣ Get Edit Product Form
**GET** `/edit/:id`
- **Description**: Display edit form for specific product
- **URL Parameters**:
  - `id` (required): Product ID (UUID)
- **Response**: HTML form page with product data
- **Error**: 404 if product not found
- **Example**: `GET /edit/550e8400-e29b-41d4-a716-446655440000`

---

### 5️⃣ Update Product
**POST** `/edit/:id`
- **Description**: Update product with optional new image
- **URL Parameters**:
  - `id` (required): Product ID
- **Content-Type**: `multipart/form-data`
- **Request Body**:
  ```
  name: string (required)
  price: number (required, > 0)
  unit_in_stock: number (required, >= 0)
  image: file (optional, replaces old image, max 5MB)
  ```
- **Behavior**:
  - If new image provided: old image is deleted
  - If no image provided: keeps existing image
- **Response**: Redirect to `/` with success message
- **Error Response**: Redisplay form with error message

**Example cURL**:
```bash
curl -X POST http://localhost:3000/edit/550e8400-e29b-41d4-a716-446655440000 \
  -F "name=Laptop Dell Updated" \
  -F "price=1199.99" \
  -F "unit_in_stock=10" \
  -F "image=@/path/to/new-image.png"
```

---

### 6️⃣ Delete Product
**POST** `/delete/:id`
- **Description**: Delete product and its image
- **URL Parameters**:
  - `id` (required): Product ID
- **Response**: JSON response
  ```json
  {
    "success": true,
    "message": "Product deleted successfully"
  }
  ```
- **Error Response**:
  ```json
  {
    "success": false,
    "message": "Error message"
  }
  ```
- **Side Effects**: 
  - Product deleted from DynamoDB
  - Image file deleted from disk
- **Example**: `POST /delete/550e8400-e29b-41d4-a716-446655440000`

**Example cURL**:
```bash
curl -X POST http://localhost:3000/delete/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json"
```

---

### 7️⃣ Get Product Details
**GET** `/detail/:id`
- **Description**: Display detailed information for specific product
- **URL Parameters**:
  - `id` (required): Product ID
- **Response**: HTML detail page with full product information
- **Error**: 404 if product not found
- **Example**: `GET /detail/550e8400-e29b-41d4-a716-446655440000`

---

## 🔄 HTTP Methods Summary

| Method | Usage | Examples |
|--------|-------|----------|
| GET | Retrieve data & display forms | `/`, `/add`, `/detail/:id` |
| POST | Submit forms & perform actions | `/add`, `/edit/:id`, `/delete/:id` |

---

## 📃 Request/Response Examples

### Example 1: Create Product
**Request**:
```http
POST /add HTTP/1.1
Host: localhost:3000
Content-Type: multipart/form-data

name=iPhone 15
price=999.99
unit_in_stock=20
image=<image_file>
```

**Response**:
```http
HTTP/1.1 302 Found
Location: /
Set-Cookie: connect.sid=...; Path=/
```

---

### Example 2: Get Product Not Found
**Request**:
```http
GET /detail/invalid-id HTTP/1.1
Host: localhost:3000
```

**Response**:
```http
HTTP/1.1 404 Not Found
Content-Type: text/html

[Error page: "Product not found"]
```

---

### Example 3: Delete Product
**Request**:
```http
POST /delete/550e8400-e29b-41d4-a716-446655440000 HTTP/1.1
Host: localhost:3000
Content-Type: application/json
```

**Response**:
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## ⚠️ Error Responses

### 400 Bad Request
Validation failed:
```json
{
  "error": "Please fill in all fields"
}
```

### 404 Not Found
Product doesn't exist:
```html
<error page>: "Product not found"
```

### 500 Internal Server Error
Server error:
```html
<error page>: "An error occurred. Please try again later."
```

---

## 📦 Product Object Structure

```javascript
{
  id: "550e8400-e29b-41d4-a716-446655440000",
  name: "iPhone 15",
  price: 999.99,
  unit_in_stock: 20,
  url_image: "/uploads/image-1710000000000-123456789.jpg",
  createdAt: "2026-03-17T10:30:45.123Z",
  updatedAt: "2026-03-17T10:30:45.123Z"
}
```

---

## 🔐 Security Considerations

1. **File Upload Security**:
   - Only images allowed (JPEG, PNG, GIF, WEBP)
   - Max 5MB file size
   - Random filename generation
   - No execution of uploaded files

2. **Input Validation**:
   - Required fields checked
   - Price positive validation
   - Stock non-negative validation

3. **Error Handling**:
   - No stack traces exposed
   - Generic error messages to users
   - Detailed logs on server

4. **Session Management**:
   - Session-based messages
   - 24-hour session timeout
   - HttpOnly cookies

---

## 📊 Data Types

| Field | Type | Constraints |
|-------|------|-------------|
| id | UUID String | Auto-generated, unique |
| name | String | Required, max 255 chars |
| price | Number | Required, > 0 |
| unit_in_stock | Number | Required, >= 0 |
| url_image | String | Optional, path to image |
| createdAt | ISO String | Auto-generated |
| updatedAt | ISO String | Auto-generated |

---

## 🎯 Usage Examples

### JavaScript Fetch API

```javascript
// Create Product
fetch('/add', {
  method: 'POST',
  body: formData // FormData with image
})
.then(response => response.text())
.then(html => console.log(html));

// Delete Product
fetch('/delete/550e8400-e29b-41d4-a716-446655440000', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => console.log(data));

// Search Products
fetch('/?search=laptop')
.then(response => response.text())
.then(html => console.log(html));
```

### cURL Examples

```bash
# Get all products
curl http://localhost:3000/

# Get detail
curl http://localhost:3000/detail/550e8400-e29b-41d4-a716-446655440000

# Create product
curl -X POST http://localhost:3000/add \
  -F "name=Product" \
  -F "price=99.99" \
  -F "unit_in_stock=10"

# Delete product
curl -X POST http://localhost:3000/delete/550e8400-e29b-41d4-a716-446655440000

# Search
curl "http://localhost:3000/?search=laptop"
```

---

## 🔄 Session Management

- **Session ID**: Stored in `connect.sid` cookie
- **Session Timeout**: 24 hours
- **Messages**: Success/error messages stored in session
- **Cleared**: After page reload in list view

---

## 🚀 Future API Enhancements

Possible improvements:
1. RESTful JSON API
2. Authentication endpoints
3. Pagination endpoints
4. Filter endpoints
5. Sort endpoints
6. Bulk operations
7. API rate limiting
8. API key authentication

---

## 📖 Related Documentation

- [README.md](README.md) - Main documentation
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Code structure
- [Models: Product.js](models/Product.js) - Database operations

---

Made with ❤️
