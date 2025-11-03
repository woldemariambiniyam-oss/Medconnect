/**
 * Patient Controller
 * Handle patient-specific operations
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const Pharmacy = require('../models/Pharmacy');
const Medicine = require('../models/Medicine');
const { Op } = require('sequelize');

/**
 * @route   GET /api/v1/patients/doctors
 * @desc    Search doctors by name, specialty, or location
 * @access  Private (Patient)
 */
const searchDoctors = asyncHandler(async (req, res) => {
  const { name, specialty, location } = req.query;
  const where = {};

  // Build search conditions
  if (name) {
    where.name = { [Op.like]: `%${name}%` };
  }

  const doctors = await Doctor.findAll({
    where: specialty ? { specialty: { [Op.like]: `%${specialty}%` } } : {},
    include: [{
      model: User,
      as: 'user',
      where,
      attributes: ['id', 'name', 'email', 'phone', 'verified']
    }]
  });

  res.json({
    success: true,
    count: doctors.length,
    data: doctors
  });
});

/**
 * @route   POST /api/v1/patients/appointments
 * @desc    Book an appointment
 * @access  Private (Patient)
 */
const bookAppointment = asyncHandler(async (req, res, next) => {
  const patientId = req.user.id;
  const { doctorId, date, time, type = 'in_person', notes } = req.body;

  // Verify doctor exists
  const doctor = await User.findOne({
    where: { id: doctorId, role: 'doctor' },
    include: [{ model: Doctor, as: 'doctor' }]
  });

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  // Check if doctor is verified
  if (!doctor.doctor?.verifiedByEfda) {
    return next(new AppError('Doctor is not verified by EFDA', 403));
  }

  // Create appointment
  const appointment = await Appointment.create({
    patientId,
    doctorId,
    date,
    time,
    type,
    notes,
    status: 'pending'
  });

  res.status(201).json({
    success: true,
    message: 'Appointment booked successfully',
    data: appointment
  });
});

/**
 * @route   GET /api/v1/patients/appointments
 * @desc    Get patient's appointment history
 * @access  Private (Patient)
 */
const getAppointments = asyncHandler(async (req, res) => {
  const patientId = req.user.id;
  const { status } = req.query;

  const where = { patientId };
  if (status) {
    where.status = status;
  }

  const appointments = await Appointment.findAll({
    where,
    include: [
      {
        model: User,
        as: 'doctor',
        attributes: ['id', 'name', 'email', 'phone'],
        include: [{ model: Doctor, as: 'doctor', attributes: ['specialty'] }]
      }
    ],
    order: [['date', 'DESC'], ['time', 'DESC']]
  });

  res.json({
    success: true,
    count: appointments.length,
    data: appointments
  });
});

/**
 * @route   GET /api/v1/patients/prescriptions
 * @desc    Get patient's prescriptions
 * @access  Private (Patient)
 */
const getPrescriptions = asyncHandler(async (req, res) => {
  const patientId = req.user.id;

  const prescriptions = await Prescription.findAll({
    where: { patientId },
    include: [
      {
        model: User,
        as: 'doctor',
        attributes: ['id', 'name', 'email'],
        include: [{ model: Doctor, as: 'doctor', attributes: ['specialty'] }]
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
 * @route   GET /api/v1/patients/pharmacies
 * @desc    Search for nearby pharmacies
 * @access  Private (Patient)
 */
const searchPharmacies = asyncHandler(async (req, res) => {
  const { name, medicine } = req.query;

  const where = {};
  if (name) {
    where.name = { [Op.like]: `%${name}%` };
  }

  const includeOptions = [
    {
      model: User,
      as: 'user',
      attributes: ['id', 'name', 'email', 'phone', 'verified']
    }
  ];

  // Include medicines if searching by medicine
  if (medicine) {
    includeOptions.push({
      model: Medicine,
      as: 'medicines',
      required: true,
      where: {
        name: { [Op.like]: `%${medicine}%` },
        quantity: { [Op.gt]: 0 }
      }
    });
  } else {
    includeOptions.push({
      model: Medicine,
      as: 'medicines',
      required: false
    });
  }

  const pharmacies = await Pharmacy.findAll({
    where,
    include: includeOptions
  });

  res.json({
    success: true,
    count: pharmacies.length,
    data: pharmacies
  });
});

/**
 * @route   GET /api/v1/patients/pharmacies/:id/medicines
 * @desc    Check medicine availability at a pharmacy
 * @access  Private (Patient)
 */
const checkMedicineAvailability = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { medicine } = req.query;

  const pharmacy = await Pharmacy.findByPk(id);
  if (!pharmacy) {
    return next(new AppError('Pharmacy not found', 404));
  }

  const where = { pharmacyId: id, quantity: { [Op.gt]: 0 } };
  if (medicine) {
    where.name = { [Op.like]: `%${medicine}%` };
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

module.exports = {
  searchDoctors,
  bookAppointment,
  getAppointments,
  getPrescriptions,
  searchPharmacies,
  checkMedicineAvailability
};

