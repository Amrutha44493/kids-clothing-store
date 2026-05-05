const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { auth, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public: view products
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);
router.get('/category/:categoryId', productController.getProductsByCategory);

// Admin: manage products
router.post('/', auth, isAdmin,upload.array('images', 5), productController.addProduct);
router.put('/:id', auth, isAdmin,upload.array('images', 5), productController.updateProduct);
router.delete('/:id', auth, isAdmin, productController.deleteProduct);

module.exports = router;
