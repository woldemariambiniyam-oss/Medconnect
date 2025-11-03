/**
 * Admin Controller
 * Handle admin-specific operations (user management, system logs, analytics)
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Pharmacy = require('../models/Pharmacy');
const Appointment = require('../models/Appointment');
const Order = require('../models/Order');
const { Op } = require('sequelize');

/**
 * @route   GET /api/v1/admin/users
 * @desc    Get all users with filtering
 * @access  Private (Admin)
 */
const getUsers = asyncHandler(async (req, res) => {
  const { role, verified, search } = req.query;
  const where = {};

  if (role) {
    where.role = role;
  }

  if (verified !== undefined) {
    where.verified = verified === 'true';
  }

  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { phone: { [Op.like]: `%${search}%` } }
    ];
  }

  const users = await User.findAll({
    where,
    attributes: { exclude: ['password'] },
    order: [['createdAt', 'DESC']]
  });

  res.json({
    success: true,
    count: users.length,
    data: users
  });
});

/**
 * @route   GET /api/v1/admin/users/:id
 * @desc    Get user by ID
 * @access  Private (Admin)
 */
const getUserById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id, {
    attributes: { exclude: ['password'] }
  });

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Get role-specific profile
  let profile = null;
  if (user.role === 'patient') {
    profile = await Patient.findOne({ where: { userId: id } });
  } else if (user.role === 'doctor') {
    profile = await Doctor.findOne({ where: { userId: id } });
  } else if (user.role === 'pharmacy') {
    profile = await Pharmacy.findOne({ where: { userId: id } });
  }

  res.json({
    success: true,
    data: {
      user,
      profile
    }
  });
});

/**
 * @route   PUT /api/v1/admin/users/:id/suspend
 * @desc    Suspend a user account
 * @access  Private (Admin)
 */
const suspendUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Add a suspended field if needed, or use verified field
  user.verified = false;
  await user.save();

  res.json({
    success: true,
    message: 'User account suspended',
    data: user
  });
});

/**
 * @route   PUT /api/v1/admin/users/:id/activate
 * @desc    Activate a user account
 * @access  Private (Admin)
 */
const activateUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  user.verified = true;
  await user.save();

  res.json({
    success: true,
    message: 'User account activated',
    data: user
  });
});

/**
 * @route   DELETE /api/v1/admin/users/:id
 * @desc    Delete a user account
 * @access  Private (Admin)
 */
const deleteUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Prevent deleting admin users
  if (user.role === 'admin') {
    return next(new AppError('Cannot delete admin user', 403));
  }

  await user.destroy();

  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});

/**
 * @route   GET /api/v1/admin/analytics
 * @desc    Get system analytics and statistics
 * @access  Private (Admin)
 */
const getAnalytics = asyncHandler(async (req, res) => {
  // Get user counts by role
  const userCounts = await User.findAll({
    attributes: [
      'role',
      [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count']
    ],
    group: ['role']
  });

  // Get total counts
  const totalUsers = await User.count();
  const totalPatients = await User.count({ where: { role: 'patient' } });
  const totalDoctors = await User.count({ where: { role: 'doctor' } });
  const totalPharmacies = await User.count({ where: { role: 'pharmacy' } });

  // Get appointment statistics
  const totalAppointments = await Appointment.count();
  const pendingAppointments = await Appointment.count({ where: { status: 'pending' } });
  const completedAppointments = await Appointment.count({ where: { status: 'completed' } });

  // Get order statistics
  const totalOrders = await Order.count();
  const completedOrders = await Order.count({ where: { status: 'delivered' } });
  const totalRevenue = await Order.sum('totalAmount', {
    where: { paymentStatus: 'completed' }
  }) || 0;

  res.json({
    success: true,
    data: {
      users: {
        total: totalUsers,
        byRole: {
          patients: totalPatients,
          doctors: totalDoctors,
          pharmacies: totalPharmacies
        }
      },
      appointments: {
        total: totalAppointments,
        pending: pendingAppointments,
        completed: completedAppointments
      },
      orders: {
        total: totalOrders,
        completed: completedOrders,
        totalRevenue: parseFloat(totalRevenue)
      }
    }
  });
});

/**
 * @route   GET /api/v1/admin/logs
 * @desc    Get system logs (placeholder)
 * @access  Private (Admin)
 */
const getLogs = asyncHandler(async (req, res) => {
  // Placeholder for system logs
  // In production, implement proper logging system (e.g., Winston, Morgan)
  res.json({
    success: true,
    message: 'System logs endpoint (placeholder)',
    data: {
      logs: [],
      message: 'Implement proper logging system for production'
    }
  });
});

/**
 * @route   POST /api/v1/admin/backup
 * @desc    Trigger database backup (placeholder)
 * @access  Private (Admin)
 */
const createBackup = asyncHandler(async (req, res) => {
  // Placeholder for backup functionality
  // In production, implement proper backup system
  res.json({
    success: true,
    message: 'Backup initiated (placeholder)',
    data: {
      status: 'success',
      message: 'Implement proper backup system for production',
      timestamp: new Date().toISOString()
    }
  });
});

module.exports = {
  getUsers,
  getUserById,
  suspendUser,
  activateUser,
  deleteUser,
  getAnalytics,
  getLogs,
  createBackup
};

