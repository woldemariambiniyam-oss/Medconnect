/**
 * Order Routes
 */

const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { validateOrder } = require('../middleware/validators');


// All routes require authentication
router.use(protect);

// Patient routes
router.post('/', authorize('patient'), validateOrder, validate, createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);

module.exports = router;
