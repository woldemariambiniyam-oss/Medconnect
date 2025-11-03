/**
 * EFDA Routes
 */

const express = require('express');
const router = express.Router();
const {
  getPendingDoctors,
  verifyDoctor,
  getPendingPharmacies,
  verifyPharmacy,
  getAllDoctors,
  getAllPharmacies
} = require('../controllers/efdaController');
const { protect, authorize } = require('../middleware/auth');

// All routes require EFDA role
router.use(protect);
router.use(authorize('efda'));

// Doctor verification routes
router.get('/doctors/pending', getPendingDoctors);
router.put('/doctors/:id/verify', verifyDoctor);
router.get('/doctors', getAllDoctors);

// Pharmacy verification routes
router.get('/pharmacies/pending', getPendingPharmacies);
router.put('/pharmacies/:id/verify', verifyPharmacy);
router.get('/pharmacies', getAllPharmacies);

module.exports = router;

