/**
 * Pharmacy Controller
 * Handle pharmacy-specific operations
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const Pharmacy = require('../models/Pharmacy');
const Medicine = require('../models/Medicine');
const Order = require('../models/Order');
const Prescription = require('../models/Prescription');
const User = require('../models/User');
const { Op } = require('sequelize');

/**
 * @route   GET /api/v1/pharmacies/inventory
 * @desc    Get pharmacy inventory
 * @access  Private (Pharmacy)
 */
const getInventory = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    return next(new AppError('Pharmacy profile not found', 404));
  }

  const { name, lowStock } = req.query;
  const where = { pharmacyId: pharmacy.id };

  if (name) {
    where.name = { [Op.like]: `%${name}%` };
  }

  if (lowStock === 'true') {
    where.quantity = { [Op.lt]: 10 }; // Assume low stock is less than 10
  }

  const medicines = await Medicine.findAll({
    where,
    order: [['name', 'ASC']]
  });

  res.json({
    success: true,
    count: medicines.length,
    data: medicines
  });
});

/**
 * @route   POST /api/v1/pharmacies/inventory
 * @desc    Add medicine to inventory
 * @access  Private (Pharmacy)
 */
const addMedicine = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    return next(new AppError('Pharmacy profile not found', 404));
  }

  const medicine = await Medicine.create({
    pharmacyId: pharmacy.id,
    ...req.body
  });

  res.status(201).json({
    success: true,
    message: 'Medicine added to inventory',
    data: medicine
  });
});

/**
 * @route   PUT /api/v1/pharmacies/inventory/:id
 * @desc    Update medicine in inventory
 * @access  Private (Pharmacy)
 */
const updateMedicine = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    throw new AppError('Pharmacy profile not found', 404);
  }

  const medicine = await Medicine.findOne({
    where: { id: req.params.id, pharmacyId: pharmacy.id }
  });

  if (!medicine) {
    return next(new AppError('Medicine not found', 404));
  }

  await medicine.update(req.body);

  res.json({
    success: true,
    message: 'Medicine updated successfully',
    data: medicine
  });
});

/**
 * @route   DELETE /api/v1/pharmacies/inventory/:id
 * @desc    Delete medicine from inventory
 * @access  Private (Pharmacy)
 */
const deleteMedicine = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    throw new AppError('Pharmacy profile not found', 404);
  }

  const medicine = await Medicine.findOne({
    where: { id: req.params.id, pharmacyId: pharmacy.id }
  });

  if (!medicine) {
    return next(new AppError('Medicine not found', 404));
  }

  await medicine.destroy();

  res.json({
    success: true,
    message: 'Medicine deleted successfully'
  });
});

/**
 * @route   GET /api/v1/pharmacies/orders
 * @desc    Get pharmacy orders
 * @access  Private (Pharmacy)
 */
const getOrders = asyncHandler(async (req, res) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    throw new AppError('Pharmacy profile not found', 404);
  }

  const { status } = req.query;
  const where = { pharmacyId: pharmacy.id };
  if (status) {
    where.status = status;
  }

  const orders = await Order.findAll({
    where,
    include: [
      {
        model: User,
        as: 'patient',
        attributes: ['id', 'name', 'email', 'phone']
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
 * @route   PUT /api/v1/pharmacies/orders/:id
 * @desc    Update order status (fulfill prescription)
 * @access  Private (Pharmacy)
 */
const updateOrder = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    throw new AppError('Pharmacy profile not found', 404);
  }

  const { status } = req.body;
  const order = await Order.findOne({
    where: { id: req.params.id, pharmacyId: pharmacy.id }
  });

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  // Update order status
  order.status = status || order.status;
  await order.save();

  // If order is being processed, update medicine quantities
  if (status === 'processing' && order.items && Array.isArray(order.items)) {
    for (const item of order.items) {
      const medicine = await Medicine.findOne({
        where: { id: item.medicineId, pharmacyId: pharmacy.id }
      });
      if (medicine && medicine.quantity >= item.quantity) {
        medicine.quantity -= item.quantity;
        await medicine.save();
      }
    }
  }

  res.json({
    success: true,
    message: 'Order updated successfully',
    data: order
  });
});

/**
 * @route   GET /api/v1/pharmacies/reports/sales
 * @desc    Generate sales report
 * @access  Private (Pharmacy)
 */
const getSalesReport = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    return next(new AppError('Pharmacy profile not found', 404));
  }

  const { startDate, endDate } = req.query;

  const where = {
    pharmacyId: pharmacy.id,
    paymentStatus: 'completed'
  };

  if (startDate && endDate) {
    where.createdAt = {
      [Op.between]: [new Date(startDate), new Date(endDate)]
    };
  }

  const orders = await Order.findAll({
    where,
    attributes: ['id', 'totalAmount', 'status', 'paymentStatus', 'createdAt']
  });

  const totalSales = orders.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
  const orderCount = orders.length;

  res.json({
    success: true,
    data: {
      period: {
        startDate: startDate || 'all',
        endDate: endDate || 'all'
      },
      totalSales,
      orderCount,
      orders
    }
  });
});

/**
 * @route   GET /api/v1/pharmacies/reports/inventory
 * @desc    Generate inventory report
 * @access  Private (Pharmacy)
 */
const getInventoryReport = asyncHandler(async (req, res, next) => {
  const pharmacy = await Pharmacy.findOne({ where: { userId: req.user.id } });
  if (!pharmacy) {
    return next(new AppError('Pharmacy profile not found', 404));
  }

  const medicines = await Medicine.findAll({
    where: { pharmacyId: pharmacy.id },
    order: [['quantity', 'ASC'], ['name', 'ASC']]
  });

  const totalValue = medicines.reduce((sum, med) => {
    return sum + (parseFloat(med.price) * parseInt(med.quantity));
  }, 0);

  const lowStockItems = medicines.filter(med => med.quantity < 10);
  const outOfStockItems = medicines.filter(med => med.quantity === 0);

  res.json({
    success: true,
    data: {
      totalItems: medicines.length,
      totalValue,
      lowStockCount: lowStockItems.length,
      outOfStockCount: outOfStockItems.length,
      lowStockItems,
      outOfStockItems,
      allMedicines: medicines
    }
  });
});

module.exports = {
  getInventory,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  getOrders,
  updateOrder,
  getSalesReport,
  getInventoryReport
};

