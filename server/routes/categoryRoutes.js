const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { auth, isAdmin } = require('../middleware/auth');

// Public: view categories
router.get('/', categoryController.getCategories);

// Admin: manage categories
router.post('/', auth, isAdmin, categoryController.addCategory);
router.put('/:id', auth, isAdmin, categoryController.updateCategory);
router.delete('/:id', auth, isAdmin, categoryController.deleteCategory);

module.exports = router;
