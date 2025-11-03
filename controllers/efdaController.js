/**
 * EFDA Controller
 * Handle EFDA-specific operations (verification, compliance)
 */

const asyncHandler = require('express-async-handler');
const { AppError } = require('../middleware/errorHandler');
const Doctor = require('../models/Doctor');
const Pharmacy = require('../models/Pharmacy');
const User = require('../models/User');

/**
 * @route   GET /api/v1/efda/doctors/pending
 * @desc    Get pending doctor verifications
 * @access  Private (EFDA)
 */
const getPendingDoctors = asyncHandler(async (req, res) => {
  const doctors = await Doctor.findAll({
    where: { verifiedByEfda: false },
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email', 'phone', 'verified']
      }
    ]
  });

  res.json({
    success: true,
    count: doctors.length,
    data: doctors
  });
});

/**
 * @route   PUT /api/v1/efda/doctors/:id/verify
 * @desc    Verify a doctor
 * @access  Private (EFDA)
 */
const verifyDoctor = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const doctor = await Doctor.findByPk(id, {
    include: [{ model: User, as: 'user' }]
  });

  if (!doctor) {
    return next(new AppError('Doctor not found', 404));
  }

  doctor.verifiedByEfda = true;
  await doctor.save();

  // Also verify the user account
  if (doctor.user) {
    doctor.user.verified = true;
    await doctor.user.save();
  }

  res.json({
    success: true,
    message: 'Doctor verified successfully',
    data: doctor
  });
});

/**
 * @route   GET /api/v1/efda/pharmacies/pending
 * @desc    Get pending pharmacy verifications
 * @access  Private (EFDA)
 */
const getPendingPharmacies = asyncHandler(async (req, res) => {
  const pharmacies = await Pharmacy.findAll({
    where: { verifiedByEfda: false },
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email', 'phone', 'verified']
      }
    ]
  });

  res.json({
    success: true,
    count: pharmacies.length,
    data: pharmacies
  });
});

/**
 * @route   PUT /api/v1/efda/pharmacies/:id/verify
 * @desc    Verify a pharmacy
 * @access  Private (EFDA)
 */
const verifyPharmacy = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const pharmacy = await Pharmacy.findByPk(id, {
    include: [{ model: User, as: 'user' }]
  });

  if (!pharmacy) {
    return next(new AppError('Pharmacy not found', 404));
  }

  pharmacy.verifiedByEfda = true;
  await pharmacy.save();

  // Also verify the user account
  if (pharmacy.user) {
    pharmacy.user.verified = true;
    await pharmacy.user.save();
  }

  res.json({
    success: true,
    message: 'Pharmacy verified successfully',
    data: pharmacy
  });
});

/**
 * @route   GET /api/v1/efda/doctors
 * @desc    Get all doctors (verified and unverified)
 * @access  Private (EFDA)
 */
const getAllDoctors = asyncHandler(async (req, res) => {
  const { verified } = req.query;
  const where = {};
  if (verified !== undefined) {
    where.verifiedByEfda = verified === 'true';
  }

  const doctors = await Doctor.findAll({
    where,
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email', 'phone', 'verified']
      }
    ]
  });

  res.json({
    success: true,
    count: doctors.length,
    data: doctors
  });
});

/**
 * @route   GET /api/v1/efda/pharmacies
 * @desc    Get all pharmacies (verified and unverified)
 * @access  Private (EFDA)
 */
const getAllPharmacies = asyncHandler(async (req, res) => {
  const { verified } = req.query;
  const where = {};
  if (verified !== undefined) {
    where.verifiedByEfda = verified === 'true';
  }

  const pharmacies = await Pharmacy.findAll({
    where,
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email', 'phone', 'verified']
      }
    ]
  });

  res.json({
    success: true,
    count: pharmacies.length,
    data: pharmacies
  });
});

module.exports = {
  getPendingDoctors,
  verifyDoctor,
  getPendingPharmacies,
  verifyPharmacy,
  getAllDoctors,
  getAllPharmacies
};

