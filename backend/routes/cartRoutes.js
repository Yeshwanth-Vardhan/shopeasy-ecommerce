const express = require('express');
const router = express.Router();
const { addToCart, getCart, removeFromCart } = require('../controllers/cartController');
const verifyToken = require('../middleware/authMiddleware');

// All cart routes are protected - user must be logged in
router.post('/', verifyToken, addToCart);
router.get('/', verifyToken, getCart);
router.delete('/:id', verifyToken, removeFromCart);

module.exports = router;