/**
 * Patient Routes
 */

const express = require('express');
const router = express.Router();
const {
  searchDoctors,
  bookAppointment,
  getAppointments,
  getPrescriptions,
  searchPharmacies,
  checkMedicineAvailability
} = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { validateAppointment } = require('../middleware/validators');


// All routes require patient role
router.use(protect);
router.use(authorize('patient'));

router.get('/doctors', searchDoctors);
router.post('/appointments', validateAppointment, validate, bookAppointment);
router.get('/appointments', getAppointments);
router.get('/prescriptions', getPrescriptions);
router.get('/pharmacies', searchPharmacies);
router.get('/pharmacies/:id/medicines', checkMedicineAvailability);

module.exports = router;
