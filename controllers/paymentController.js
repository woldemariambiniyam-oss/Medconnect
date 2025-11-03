/**
 * Payment Controller
 * Handle payment processing via Chapa API
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const { initializePayment, verifyPayment } = require('../utils/chapa');
const { sendPaymentConfirmation } = require('../utils/email');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const User = require('../models/User');
const crypto = require('crypto');

/**
 * @route   POST /api/v1/payments/initialize
 * @desc    Initialize payment for an order
 * @access  Private
 */
const initializePaymentHandler = asyncHandler(async (req, res, next) => {
  const userId = req.user.id;
  const { orderId } = req.body;

  // Get order
  const order = await Order.findOne({
    where: { id: orderId, patientId: userId },
    include: [{ model: User, as: 'patient' }]
  });

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  if (order.paymentStatus === 'completed') {
    return next(new AppError('Order already paid', 400));
  }

  // Generate unique transaction reference
  const txRef = `MEDCONNECT-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;

  // Get patient info
  const patient = order.patient;

  // Initialize payment with Chapa
  try {
    const paymentResult = await initializePayment({
      amount: parseFloat(order.totalAmount),
      email: patient.email,
      firstName: patient.name.split(' ')[0] || patient.name,
      lastName: patient.name.split(' ').slice(1).join(' ') || '',
      phone: patient.phone,
      txRef,
      callbackUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/callback`,
      returnUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/return`
    });

    // Create payment record
    const payment = await Payment.create({
      orderId: order.id,
      chapaTxRef: txRef,
      amount: order.totalAmount,
      status: 'pending'
    });

    res.json({
      success: true,
      message: 'Payment initialized successfully',
      data: {
        payment,
        checkoutUrl: paymentResult.checkoutUrl,
        txRef: paymentResult.txRef
      }
    });
  } catch (error) {
    return next(new AppError(error.message || 'Failed to initialize payment', 500));
  }
});

/**
 * @route   POST /api/v1/payments/verify
 * @desc    Verify payment transaction
 * @access  Private
 */
const verifyPaymentHandler = asyncHandler(async (req, res, next) => {
  const { txRef } = req.body;

  if (!txRef) {
    return next(new AppError('Transaction reference is required', 400));
  }

  // Find payment record
  const payment = await Payment.findOne({
    where: { chapaTxRef: txRef },
    include: [{ model: Order, as: 'order', include: [{ model: User, as: 'patient' }] }]
  });

  if (!payment) {
    return next(new AppError('Payment record not found', 404));
  }

  if (payment.status === 'completed') {
    return res.json({
      success: true,
      message: 'Payment already verified',
      data: payment
    });
  }

  // Verify payment with Chapa
  try {
    const verificationResult = await verifyPayment(txRef);

    if (verificationResult.success && verificationResult.paymentData.status === 'success') {
      // Update payment status
      payment.status = 'completed';
      payment.paidAt = new Date();
      payment.paymentMethod = verificationResult.paymentData.payment_method || 'unknown';
      await payment.save();

      // Update order payment status
      const order = payment.order;
      order.paymentStatus = 'completed';
      await order.save();

      // Send confirmation email (async)
      if (order.patient) {
        sendPaymentConfirmation(order.patient.email, {
          amount: payment.amount,
          transactionRef: txRef,
          date: new Date().toLocaleDateString()
        }).catch(console.error);
      }

      res.json({
        success: true,
        message: 'Payment verified successfully',
        data: payment
      });
    } else {
      payment.status = 'failed';
      await payment.save();

      return next(new AppError('Payment verification failed', 400));
    }
  } catch (error) {
    return next(new AppError(error.message || 'Failed to verify payment', 500));
  }
});

/**
 * @route   POST /api/v1/payments/callback
 * @desc    Chapa payment callback webhook
 * @access  Public (Chapa webhook)
 */
const paymentCallback = asyncHandler(async (req, res) => {
  // Handle Chapa webhook callback
  const { tx_ref, status } = req.body;

  if (!tx_ref) {
    return res.status(400).json({ success: false, message: 'Transaction reference required' });
  }

  // Find and update payment
  const payment = await Payment.findOne({ where: { chapaTxRef: tx_ref } });
  if (payment) {
    if (status === 'success') {
      payment.status = 'completed';
      payment.paidAt = new Date();

      // Update order
      const order = await Order.findByPk(payment.orderId);
      if (order) {
        order.paymentStatus = 'completed';
        await order.save();
      }
    } else {
      payment.status = 'failed';
    }
    await payment.save();
  }

  res.json({ success: true, message: 'Callback processed' });
});

/**
 * @route   GET /api/v1/payments/history
 * @desc    Get user payment history
 * @access  Private
 */
const getPaymentHistory = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  // Get payments for user's orders
  const orders = await Order.findAll({
    where: { patientId: userId },
    attributes: ['id']
  });

  const orderIds = orders.map(order => order.id);

  const payments = await Payment.findAll({
    where: { orderId: orderIds },
    include: [{ model: Order, as: 'order' }],
    order: [['createdAt', 'DESC']]
  });

  res.json({
    success: true,
    count: payments.length,
    data: payments
  });
});

module.exports = {
  initializePaymentHandler,
  verifyPaymentHandler,
  paymentCallback,
  getPaymentHistory
};

