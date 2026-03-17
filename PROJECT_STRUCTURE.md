# 📂 Project Structure - Product Management System

```
ThanhTung/
│
├── 📄 app.js                      # Entry point - Ứng dụng chính
├── 📄 package.json                # Dependencies & npm scripts
├── 📄 docker-compose.yml          # Docker configuration cho DynamoDB
├── 📄 .gitignore                  # Git ignore rules
├── 📄 .env.example                # Environment variables template
│
├── 📂 config/                     # Configuration files
│   ├── db.js                      # DynamoDB client setup
│   └── initializeTable.js         # Auto table creation on startup
│
├── 📂 models/                     # Data models
│   └── Product.js                 # Product model (DynamoDB operations)
│
├── 📂 controllers/                # Business logic
│   └── ProductController.js       # Product CRUD controllers
│
├── 📂 routes/                     # API routes
│   └── products.js                # Product routes
│
├── 📂 middleware/                 # Custom middleware
│   └── upload.js                  # Multer file upload configuration
│
├── 📂 views/                      # EJS templates
│   ├── layout.ejs                 # Main layout template
│   ├── index.ejs                  # Product list page
│   ├── add.ejs                    # Add product form
│   ├── edit.ejs                   # Edit product form
│   ├── detail.ejs                 # Product detail page
│   ├── error.ejs                  # Error page
│   └── layouts/
│       └── header.ejs             # Header component
│
├── 📂 public/                     # Static files
│   ├── css/
│   │   └── style.css              # Main stylesheet
│   ├── js/
│   │   └── app.js                 # Client-side scripts
│   └── uploads/                   # Product images (auto-created)
│       └── .gitkeep
│
├── 📂 scripts/                    # Utility scripts
│   ├── setup-db.js                # Database setup helper
│   └── test-connection.js         # DynamoDB connection tester
│
├── 📂 utils/                      # Helper utilities
│   └── helpers.js                 # Common utility functions
│
├── 📂 data/                       # DynamoDB data (created by Docker)
│
├── 📄 setup.bat                   # Windows setup script
│
├── 📚 Documentation:
│   ├── README.md                  # Main documentation
│   ├── QUICK_START.md             # Quick start guide
│   ├── INSTALLATION.md            # Detailed installation
│   ├── REQUIREMENTS.md            # System requirements
│   └── PROJECT_STRUCTURE.md       # This file
│
```

---

## 📋 File & Folder Descriptions

### Root Files

| File | Purpose |
|------|---------|
| `app.js` | Entry point, setup Express, routes, middleware |
| `package.json` | Node dependencies, npm scripts |
| `docker-compose.yml` | Docker DynamoDB Local configuration |
| `.gitignore` | Git ignore rules |
| `.env.example` | Template for environment variables |
| `setup.bat` | Windows automation setup script |

---

### 📂 `config/` - Configuration

| File | Purpose |
|------|---------|
| `db.js` | DynamoDB DocumentClient configuration |
| `initializeTable.js` | Auto-creates Products table on startup |

**Usage**: Imported by app.js and models

---

### 📂 `models/` - Data Models

| File | Purpose |
|------|---------|
| `Product.js` | Product model with CRUD methods |

**Methods**:
- `findAll()` - Get all products
- `findById(id)` - Get single product
- `create(data)` - Create product
- `update(id, data)` - Update product
- `delete(id)` - Delete product
- `search(term)` - Search products by name

---

### 📂 `controllers/` - Business Logic

| File | Purpose |
|------|---------|
| `ProductController.js` | Product controller with 7 actions |

**Actions**:
- `index()` - List all products with search
- `showAddForm()` - Show add product form
- `add()` - Create product with file upload
- `showEditForm()` - Show edit product form
- `edit()` - Update product with file upload
- `delete()` - Delete product & image
- `detail()` - Show product details

---

### 📂 `routes/` - API Routes

| File | Purpose |
|------|---------|
| `products.js` | Product routes with Multer |

**Routes**:
| Method | URL | Action |
|--------|-----|--------|
| GET | `/` | index - List products |
| GET | `/add` | showAddForm - Add form |
| POST | `/add` | add - Create product |
| GET | `/edit/:id` | showEditForm - Edit form |
| POST | `/edit/:id` | edit - Update product |
| POST | `/delete/:id` | delete - Delete product |
| GET | `/detail/:id` | detail - Show details |

---

### 📂 `middleware/` - Custom Middleware

| File | Purpose |
|------|---------|
| `upload.js` | Multer configuration for file uploads |

**Config**:
- Max file size: 5MB
- Allowed formats: JPEG, PNG, GIF, WEBP
- Destination: `public/uploads/`
- Auto filename generation

---

### 📂 `views/` - EJS Templates

| File | Purpose |
|--------|---------|
| `layout.ejs` | Base layout template |
| `index.ejs` | Product listing with table |
| `add.ejs` | Add product form |
| `edit.ejs` | Edit product form |
| `detail.ejs` | Product detail page |
| `error.ejs` | Error page |
| `layouts/header.ejs` | Header component |

**Features**:
- Bootstrap 5 styling
- Responsive design
- Form validation
- Image preview
- Search functionality

---

### 📂 `public/` - Static Files

#### CSS
| File | Purpose |
|------|---------|
| `css/style.css` | Main stylesheet |

**Features**:
- Bootstrap 5 integration
- Custom gradients
- Responsive design
- Hover effects
- Print styles

#### JavaScript
| File | Purpose |
|------|---------|
| `js/app.js` | Client-side utilities |

**Functions**:
- Auto-hide alerts
- Format currency
- Format dates
- Show notifications

#### Uploads
- `uploads/` - Product images directory
- Auto-created on first upload
- Images deleted when product deleted

---

### 📂 `scripts/` - Utility Scripts

| File | Purpose |
|------|---------|
| `setup-db.js` | Setup/verify Products table |
| `test-connection.js` | Test DynamoDB connection |

**Usage**:
```bash
npm run setup              # Run setup-db.js
npm run test-connection   # Run test-connection.js
```

---

### 📂 `utils/` - Helper Utilities

| File | Purpose |
|------|---------|
| `helpers.js` | Common utility functions |

**Functions**:
- `formatCurrency(amount)`
- `formatDateTime(dateString)`
- `validateProductData(data)`

---

### 📂 `data/` - DynamoDB Storage

Created by Docker on `docker-compose up -d`

- Stores DynamoDB Local data
- Persists between container restarts
- Delete with `docker-compose down -v`

---

## 🔄 Data Flow

```
Request
  ↓
routes/products.js
  ↓
controllers/ProductController.js
  ↓
models/Product.js
  ↓
config/db.js (DynamoDB)
  ↓
views/[name].ejs
  ↓
Response (HTML/JSON)
```

---

## 📊 MVC Architecture

```
M (Model)
├── Product.js
└── Database operations

V (View)
├── *.ejs templates
└── HTML/CSS rendering

C (Controller)
├── ProductController.js
└── Request handling & logic
```

---

## 🗄️ Database Schema

**Table**: `Products`

```javascript
{
  id: String (UUID),           // Primary Key
  name: String,                // Product name
  price: Number,               // Product price
  unit_in_stock: Number,       // Stock quantity
  url_image: String,           // Image path (/uploads/...)
  createdAt: String,           // ISO timestamp
  updatedAt: String            // ISO timestamp
}
```

---

## 📦 Dependencies

```json
{
  "express": "^4.18.2",          // Web framework
  "ejs": "^3.1.9",               // Template engine
  "aws-sdk": "^2.1500.0",        // DynamoDB SDK
  "multer": "^1.4.5-lts.1",      // File upload
  "uuid": "^9.0.0",              // UUID generator
  "body-parser": "^1.20.2",      // Request parser
  "express-session": "^1.17.3",  // Session management
  "express-validator": "^7.0.0"  // Validation (optional)
}
```

---

## 🚀 Key Features by File

### Validation
- Controllers: Input validation
- Models: Type checking
- Middleware: File type validation

### Error Handling
- Controllers: Try-catch blocks
- app.js: Global error handler
- Views: Error page display

### Image Upload
- middleware/upload.js: Multer config
- controllers: File handling
- views: Image preview & display

### Search
- models/Product.js: Search method
- controllers: Search logic
- views: Search form & results

### Session Management
- app.js: Session config
- controllers: Message setting
- views: Message display

---

## 🔒 Security Features

- File upload validation (type & size)
- Input validation
- Session handling
- Error messages (no stack traces shown)
- .gitignore (no secrets in repo)

---

## 📈 Scaling Considerations

For future updates:

1. **Add user authentication**: `models/User.js`, `middleware/auth.js`
2. **Add pagination**: Modify `models/Product.js`
3. **Add caching**: Redis integration
4. **Add logging**: Winston or Morgan
5. **Add API rate limiting**: Express-ratelimit
6. **Add input sanitization**: XSS prevention

---

## 🧪 Testing Entry Points

Test each layer:

1. **Models**: `npm run test-connection`
2. **Controllers**: Access routes via browser
3. **Middleware**: Upload files in forms
4. **Views**: Check CSS & UI rendering

---

## 📚 Related Files

- `README.md` - Full documentation
- `QUICK_START.md` - Quick setup
- `INSTALLATION.md` - Step-by-step guide
- `REQUIREMENTS.md` - System requirements

---

Made with ❤️
