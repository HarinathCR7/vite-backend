const express = require('express');
const auth = require('../middleware/auth');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart
} = require('../controllers/cartController');
const router = express.Router();

// Get user cart
router.get('/', auth, getCart);

// Create/Add to cart
router.post('/', auth, addToCart);

// Add item to cart
router.post('/add', auth, addToCart);

// Update cart item
router.put('/update/:productId', auth, updateCartItem);

// Remove item from cart
router.delete('/remove/:productId', auth, removeFromCart);

module.exports = router;