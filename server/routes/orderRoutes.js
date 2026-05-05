const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { auth, isAdmin } = require('../middleware/auth');

// User routes
router.post('/', auth, orderController.placeOrder);   // Checkout
router.get('/', auth, orderController.getUserOrders); // View own orders
router.get('/:id', auth, orderController.getOrder);   // View single order

// Admin routes
router.get('/admin/all', auth, isAdmin, orderController.getAllOrders);
router.put('/:id/status', auth, isAdmin, orderController.updateOrderStatus);

module.exports = router;
