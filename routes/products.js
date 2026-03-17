const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/ProductController');
const upload = require('../middleware/upload');

// Routes
router.get('/', ProductController.index);
router.get('/add', ProductController.showAddForm);
router.post('/add', upload.single('image'), ProductController.add);
router.get('/edit/:id', ProductController.showEditForm);
router.post('/edit/:id', upload.single('image'), ProductController.edit);
router.post('/delete/:id', ProductController.delete);
router.get('/detail/:id', ProductController.detail);

module.exports = router;
