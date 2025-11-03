/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  suspendUser,
  activateUser,
  deleteUser,
  getAnalytics,
  getLogs,
  createBackup
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All routes require admin role
router.use(protect);
router.use(authorize('admin'));

// User management routes
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id/suspend', suspendUser);
router.put('/users/:id/activate', activateUser);
router.delete('/users/:id', deleteUser);

// System management routes
router.get('/analytics', getAnalytics);
router.get('/logs', getLogs);
router.post('/backup', createBackup);

module.exports = router;

