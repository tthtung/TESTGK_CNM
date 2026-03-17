const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const expressLayouts = require('express-ejs-layouts');

// Initialize Express app
const app = express();

// Load routes
const productRoutes = require('./routes/products');

// Initialize DynamoDB table
require('./config/initializeTable');

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout');
app.use(expressLayouts);

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session configuration
app.use(session({
  secret: 'product-management-secret-key-2026',
  resave: false,
  saveUninitialized: true,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true
  }
}));

// Make one-time session messages available to all views
app.use((req, res, next) => {
  res.locals.message = req.session?.message || null;
  if (req.session?.message) {
    delete req.session.message;
  }
  next();
});

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', productRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  // Handle multer file upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    req.session = req.session || {};
    req.session.message = {
      type: 'error',
      text: 'File is too large. Maximum size is 5MB'
    };
    return res.status(400).redirect(req.get('referer') || '/add');
  }

  if (err.message && err.message.includes('Only image files are allowed')) {
    req.session = req.session || {};
    req.session.message = {
      type: 'error',
      text: err.message
    };
    return res.status(400).redirect(req.get('referer') || '/add');
  }

  res.status(500).render('error', {
    title: 'Error',
    message: 'An error occurred. Please try again later.'
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Not Found',
    message: 'Page not found'
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║  Product Management Application Running    ║
║  Server: http://localhost:${PORT}           ║
║  DynamoDB: http://localhost:8000           ║
║  Make sure Docker is running DynamoDB!     ║
╚════════════════════════════════════════════╝
  `);
});
