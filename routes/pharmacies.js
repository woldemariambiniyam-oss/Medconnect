/**
 * Pharmacy Routes
 */

const express = require('express');
const router = express.Router();
const {
  getInventory,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  getOrders,
  updateOrder,
  getSalesReport,
  getInventoryReport
} = require('../controllers/pharmacyController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { validateMedicine } = require('../middleware/validators');


// All routes require pharmacy role
router.use(protect);
router.use(authorize('pharmacy'));

// Inventory routes
router.get('/inventory', getInventory);
router.post('/inventory', validateMedicine, validate, addMedicine);
router.put('/inventory/:id', updateMedicine);
router.delete('/inventory/:id', deleteMedicine);

// Order routes
router.get('/orders', getOrders);
router.put('/orders/:id', updateOrder);

// Report routes
router.get('/reports/sales', getSalesReport);
router.get('/reports/inventory', getInventoryReport);

module.exports = router;
