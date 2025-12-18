const express = require('express');
const auth = require('../middleware/auth');
const {
  createOrder,
  getUserOrders,
  getOrderById
} = require('../controllers/orderController');
const router = express.Router();

// Create order
router.post('/', auth, createOrder);

// Get user orders
router.get('/', auth, getUserOrders);

// Get single order
router.get('/:id', auth, getOrderById);

module.exports = router;