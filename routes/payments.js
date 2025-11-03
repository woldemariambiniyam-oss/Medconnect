/**
 * Payment Routes
 */

const express = require('express');
const router = express.Router();
const {
  initializePaymentHandler,
  verifyPaymentHandler,
  paymentCallback,
  getPaymentHistory
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// Protected routes
router.use('/initialize', protect);
router.use('/verify', protect);
router.use('/history', protect);

router.post('/initialize', initializePaymentHandler);
router.post('/verify', verifyPaymentHandler);
router.get('/history', getPaymentHistory);

// Public callback route (webhook from Chapa)
router.post('/callback', paymentCallback);

module.exports = router;

