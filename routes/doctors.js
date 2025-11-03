/**
 * Doctor Routes
 */

const express = require('express');
const router = express.Router();
const {
  getAppointments,
  updateAppointment,
  issuePrescription,
  getPrescriptions,
  getPatientHistory,
  audioConsultation,
  videoConsultation
} = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { validatePrescription } = require('../middleware/validators');


// All routes require doctor role
router.use(protect);
router.use(authorize('doctor'));

router.get('/appointments', getAppointments);
router.put('/appointments/:id', updateAppointment);
router.post('/prescriptions', validatePrescription, validate, issuePrescription);
router.get('/prescriptions', getPrescriptions);
router.get('/patients/:id/history', getPatientHistory);
router.post('/consultations/:id/audio', audioConsultation);
router.post('/consultations/:id/video', videoConsultation);

module.exports = router;
