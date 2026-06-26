const express = require('express');
const router = express.Router();
const { placeOrder, getOrders } = require('../controllers/orderController');
const verifyToken = require('../middleware/authMiddleware');

// POST /api/orders - place order
router.post('/', verifyToken, placeOrder);

// GET /api/orders - get my orders
router.get('/', verifyToken, getOrders);

module.exports = router;