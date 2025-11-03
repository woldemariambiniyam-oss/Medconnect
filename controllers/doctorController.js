/**
 * Doctor Controller
 * Handle doctor-specific operations
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const Patient = require('../models/Patient');
const { sendPrescriptionNotification } = require('../utils/email');
const Notification = require('../models/Notification');

/**
 * @route   GET /api/v1/doctors/appointments
 * @desc    Get doctor's appointments
 * @access  Private (Doctor)
 */
const getAppointments = asyncHandler(async (req, res) => {
  const doctorId = req.user.id;
  const { status, date } = req.query;

  const where = { doctorId };
  if (status) {
    where.status = status;
  }
  if (date) {
    where.date = date;
  }

  const appointments = await Appointment.findAll({
    where,
    include: [
      {
        model: User,
        as: 'patient',
        attributes: ['id', 'name', 'email', 'phone'],
        include: [{ model: Patient, as: 'patient', attributes: ['age', 'gender'] }]
      }
    ],
    order: [['date', 'ASC'], ['time', 'ASC']]
  });

  res.json({
    success: true,
    count: appointments.length,
    data: appointments
  });
});

/**
 * @route   PUT /api/v1/doctors/appointments/:id
 * @desc    Update appointment status
 * @access  Private (Doctor)
 */
const updateAppointment = asyncHandler(async (req, res, next) => {
  const doctorId = req.user.id;
  const { id } = req.params;
  const { status, notes } = req.body;

  const appointment = await Appointment.findOne({
    where: { id, doctorId }
  });

  if (!appointment) {
    return next(new AppError('Appointment not found', 404));
  }

  if (status) appointment.status = status;
  if (notes) appointment.notes = notes;

  await appointment.save();

  res.json({
    success: true,
    message: 'Appointment updated successfully',
    data: appointment
  });
});

/**
 * @route   POST /api/v1/doctors/prescriptions
 * @desc    Issue a digital prescription
 * @access  Private (Doctor)
 */
const issuePrescription = asyncHandler(async (req, res, next) => {
  const doctorId = req.user.id;
  const { patientId, appointmentId, diagnosis, medicines, instructions } = req.body;

  // Verify patient exists
  const patient = await User.findOne({
    where: { id: patientId, role: 'patient' }
  });

  if (!patient) {
    return next(new AppError('Patient not found', 404));
  }

  // Validate medicines array
  if (!medicines || !Array.isArray(medicines) || medicines.length === 0) {
    return next(new AppError('At least one medicine is required', 400));
  }

  // Create prescription
  const prescription = await Prescription.create({
    doctorId,
    patientId,
    appointmentId: appointmentId || null,
    diagnosis,
    medicines,
    instructions
  });

  // Mark appointment as completed if provided
  if (appointmentId) {
    const appointment = await Appointment.findOne({
      where: { id: appointmentId, doctorId, patientId }
    });
    if (appointment) {
      appointment.status = 'completed';
      await appointment.save();
    }
  }

  // Create notification
  await Notification.create({
    userId: patientId,
    type: 'prescription',
    title: 'New Prescription Issued',
    message: `Dr. ${req.user.name} has issued a new prescription for you.`,
    relatedId: prescription.id
  });

  // Send email notification (async)
  const doctorName = req.user.name;
  sendPrescriptionNotification(patient.email, {
    doctorName,
    diagnosis,
    date: new Date().toLocaleDateString()
  }).catch(console.error);

  res.status(201).json({
    success: true,
    message: 'Prescription issued successfully',
    data: prescription
  });
});

/**
 * @route   GET /api/v1/doctors/prescriptions
 * @desc    Get doctor's prescriptions
 * @access  Private (Doctor)
 */
const getPrescriptions = asyncHandler(async (req, res) => {
  const doctorId = req.user.id;
  const { patientId } = req.query;

  const where = { doctorId };
  if (patientId) {
    where.patientId = patientId;
  }

  const prescriptions = await Prescription.findAll({
    where,
    include: [
      {
        model: User,
        as: 'patient',
        attributes: ['id', 'name', 'email', 'phone'],
        include: [{ model: Patient, as: 'patient' }]
      }
    ],
    order: [['dateIssued', 'DESC']]
  });

  res.json({
    success: true,
    count: prescriptions.length,
    data: prescriptions
  });
});

/**
 * @route   GET /api/v1/doctors/patients/:id/history
 * @desc    Get patient medical history
 * @access  Private (Doctor)
 */
const getPatientHistory = asyncHandler(async (req, res, next) => {
  const { id: patientId } = req.params;

  const patient = await User.findOne({
    where: { id: patientId, role: 'patient' },
    include: [{ model: Patient, as: 'patient' }]
  });

  if (!patient) {
    return next(new AppError('Patient not found', 404));
  }

  // Get all prescriptions for this patient
  const prescriptions = await Prescription.findAll({
    where: { patientId },
    include: [
      {
        model: User,
        as: 'doctor',
        attributes: ['id', 'name']
      }
    ],
    order: [['dateIssued', 'DESC']]
  });

  // Get appointment history
  const appointments = await Appointment.findAll({
    where: { patientId },
    include: [
      {
        model: User,
        as: 'doctor',
        attributes: ['id', 'name']
      }
    ],
    order: [['date', 'DESC']]
  });

  res.json({
    success: true,
    data: {
      patient,
      prescriptions,
      appointments
    }
  });
});

/**
 * @route   POST /api/v1/doctors/consultations/:id/audio
 * @desc    Placeholder for audio consultation endpoint
 * @access  Private (Doctor)
 */
const audioConsultation = asyncHandler(async (req, res) => {
  // Placeholder endpoint for audio consultation
  res.json({
    success: true,
    message: 'Audio consultation endpoint (placeholder)',
    data: {
      appointmentId: req.params.id,
      type: 'audio',
      status: 'available'
    }
  });
});

/**
 * @route   POST /api/v1/doctors/consultations/:id/video
 * @desc    Placeholder for video consultation endpoint
 * @access  Private (Doctor)
 */
const videoConsultation = asyncHandler(async (req, res) => {
  // Placeholder endpoint for video consultation
  res.json({
    success: true,
    message: 'Video consultation endpoint (placeholder)',
    data: {
      appointmentId: req.params.id,
      type: 'video',
      status: 'available'
    }
  });
});

module.exports = {
  getAppointments,
  updateAppointment,
  issuePrescription,
  getPrescriptions,
  getPatientHistory,
  audioConsultation,
  videoConsultation
};

