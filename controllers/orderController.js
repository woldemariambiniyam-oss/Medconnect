/**
 * Order Controller
 * Handle order creation and management
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const { Order, Pharmacy, Medicine, Prescription, User } = require('../models/index');
const { Op } = require('sequelize');

/**
 * @route   POST /api/v1/orders
 * @desc    Create a new order
 * @access  Private (Patient)
 */
const createOrder = asyncHandler(async (req, res, next) => {
  const patientId = req.user.id;
  const { pharmacyId, prescriptionId, items, deliveryAddress } = req.body;

  // Verify pharmacy exists
  const pharmacy = await Pharmacy.findByPk(pharmacyId);
  if (!pharmacy) {
    return next(new AppError('Pharmacy not found', 404));
  }

  // Verify prescription if provided
  if (prescriptionId) {
    const prescription = await Prescription.findOne({
      where: { id: prescriptionId, patientId }
    });
    if (!prescription) {
      return next(new AppError('Prescription not found', 404));
    }
  }

  // Validate items and calculate total
  if (!items || !Array.isArray(items) || items.length === 0) {
    return next(new AppError('At least one item is required', 400));
  }

  let totalAmount = 0;
  for (const item of items) {
    const medicine = await Medicine.findOne({
      where: { id: item.medicineId, pharmacyId }
    });

    if (!medicine) {
      return next(new AppError(`Medicine with ID ${item.medicineId} not found in this pharmacy`, 404));
    }

    if (medicine.quantity < item.quantity) {
      return next(new AppError(`Insufficient stock for ${medicine.name}. Available: ${medicine.quantity}`, 400));
    }

    totalAmount += parseFloat(medicine.price) * parseInt(item.quantity);
  }

  // Create order
  const order = await Order.create({
    patientId,
    pharmacyId,
    prescriptionId: prescriptionId || null,
    items,
    totalAmount: totalAmount.toFixed(2),
    status: 'pending',
    paymentStatus: 'pending',
    deliveryAddress
  });

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    data: order
  });
});

/**
 * @route   GET /api/v1/orders
 * @desc    Get user's orders
 * @access  Private
 */
const getOrders = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { status, paymentStatus } = req.query;

  const where = { patientId: userId };
  if (status) {
    where.status = status;
  }
  if (paymentStatus) {
    where.paymentStatus = paymentStatus;
  }

  const orders = await Order.findAll({
    where,
    include: [
      {
        model: Pharmacy,
        as: 'pharmacy',
        attributes: ['id', 'name', 'address'],
        include: [{ model: User, as: 'user', attributes: ['name', 'phone'] }]
      },
      {
        model: Prescription,
        as: 'prescription',
        required: false
      }
    ],
    order: [['createdAt', 'DESC']]
  });

  res.json({
    success: true,
    count: orders.length,
    data: orders
  });
});

/**
 * @route   GET /api/v1/orders/:id
 * @desc    Get order by ID
 * @access  Private
 */
const getOrderById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  const order = await Order.findOne({
    where: { id, patientId: userId },
    include: [
      {
        model: Pharmacy,
        as: 'pharmacy',
        include: [{ model: User, as: 'user' }]
      },
      {
        model: Prescription,
        as: 'prescription'
      }
    ]
  });

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  res.json({
    success: true,
    data: order
  });
});

module.exports = {
  createOrder,
  getOrders,
  getOrderById
};

