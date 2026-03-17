const Product = require('../models/Product');
const path = require('path');
const fs = require('fs');

class ProductController {
  // Display all products
  static async index(req, res) {
    try {
      const query = req.query.search || '';
      let products;

      if (query) {
        products = await Product.search(query);
      } else {
        products = await Product.findAll();
      }

      // Sort by created date (newest first)
      products.sort((a, b) => {
        const dateA = new Date(b.createdAt || 0);
        const dateB = new Date(a.createdAt || 0);
        return dateA - dateB;
      });

      res.render('index', {
        title: 'Product Management',
        products: products,
        searchQuery: query,
        message: res.locals.message
      });
    } catch (error) {
      console.error('Error in index:', error);
      res.status(500).render('error', {
        title: 'Error',
        message: 'Unable to fetch products'
      });
    }
  }

  // Show add product form
  static async showAddForm(req, res) {
    try {
      res.render('add', {
        title: 'Add Product',
        product: null,
        error: null
      });
    } catch (error) {
      console.error('Error in showAddForm:', error);
      res.status(500).render('error', {
        title: 'Error',
        message: 'Unable to load add form'
      });
    }
  }

  // Add new product
  static async add(req, res) {
    try {
      const { name, price, unit_in_stock } = req.body;

      // Validation
      if (!name || !price || !unit_in_stock) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).render('add', {
          title: 'Add Product',
          product: null,
          error: 'Please fill in all fields'
        });
      }

      if (isNaN(price) || parseFloat(price) <= 0) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).render('add', {
          title: 'Add Product',
          product: null,
          error: 'Price must be a positive number'
        });
      }

      if (isNaN(unit_in_stock) || parseInt(unit_in_stock) < 0) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).render('add', {
          title: 'Add Product',
          product: null,
          error: 'Unit in stock must be a non-negative number'
        });
      }

      const productData = {
        name: name.trim(),
        price: price,
        unit_in_stock: unit_in_stock,
        url_image: req.file ? '/uploads/' + req.file.filename : ''
      };

      const newProduct = await Product.create(productData);

      req.session = req.session || {};
      req.session.message = {
        type: 'success',
        text: 'Product added successfully!'
      };

      res.redirect('/');
    } catch (error) {
      console.error('Error in add:', error);
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).render('add', {
        title: 'Add Product',
        product: null,
        error: 'Error adding product'
      });
    }
  }

  // Show edit form
  static async showEditForm(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).render('error', {
          title: 'Error',
          message: 'Product not found'
        });
      }

      res.render('edit', {
        title: 'Edit Product',
        product: product,
        error: null
      });
    } catch (error) {
      console.error('Error in showEditForm:', error);
      res.status(500).render('error', {
        title: 'Error',
        message: 'Unable to load edit form'
      });
    }
  }

  // Update product
  static async edit(req, res) {
    try {
      const { id } = req.params;
      const { name, price, unit_in_stock } = req.body;

      // Find existing product
      const existingProduct = await Product.findById(id);
      if (!existingProduct) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(404).render('error', {
          title: 'Error',
          message: 'Product not found'
        });
      }

      // Validation
      if (!name || !price || !unit_in_stock) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).render('edit', {
          title: 'Edit Product',
          product: existingProduct,
          error: 'Please fill in all fields'
        });
      }

      if (isNaN(price) || parseFloat(price) <= 0) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).render('edit', {
          title: 'Edit Product',
          product: existingProduct,
          error: 'Price must be a positive number'
        });
      }

      if (isNaN(unit_in_stock) || parseInt(unit_in_stock) < 0) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).render('edit', {
          title: 'Edit Product',
          product: existingProduct,
          error: 'Unit in stock must be a non-negative number'
        });
      }

      const updateData = {
        name: name.trim(),
        price: price,
        unit_in_stock: unit_in_stock
      };

      // Delete old image if new image is uploaded
      if (req.file && existingProduct.url_image) {
        const oldImagePath = path.join(__dirname, '../public', existingProduct.url_image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }

      // Add new image path if uploaded
      if (req.file) {
        updateData.url_image = '/uploads/' + req.file.filename;
      }

      const updatedProduct = await Product.update(id, updateData);

      req.session = req.session || {};
      req.session.message = {
        type: 'success',
        text: 'Product updated successfully!'
      };

      res.redirect('/');
    } catch (error) {
      console.error('Error in edit:', error);
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).render('error', {
        title: 'Error',
        message: 'Error updating product'
      });
    }
  }

  // Delete product
  static async delete(req, res) {
    try {
      const { id } = req.params;

      // Find product to get image path
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      // Delete image file
      if (product.url_image) {
        const imagePath = path.join(__dirname, '../public', product.url_image);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }

      // Delete from database
      await Product.delete(id);

      req.session = req.session || {};
      req.session.message = {
        type: 'success',
        text: 'Product deleted successfully!'
      };

      res.json({
        success: true,
        message: 'Product deleted successfully'
      });
    } catch (error) {
      console.error('Error in delete:', error);
      res.status(500).json({
        success: false,
        message: 'Error deleting product'
      });
    }
  }

  // Show product details
  static async detail(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).render('error', {
          title: 'Error',
          message: 'Product not found'
        });
      }

      res.render('detail', {
        title: 'Product Details',
        product: product
      });
    } catch (error) {
      console.error('Error in detail:', error);
      res.status(500).render('error', {
        title: 'Error',
        message: 'Unable to load product details'
      });
    }
  }
}

module.exports = ProductController;
