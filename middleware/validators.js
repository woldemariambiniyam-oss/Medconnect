/**
 * Validation Rules
 * Express-validator rules for request validation
 */

const { body } = require('express-validator');

// User registration validation
const validateRegistration = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^(\+251|251|0)?[9|7][0-9]{8}$/)
    .withMessage('Please provide a valid Ethiopian phone number (e.g., +251911123456 or 0911123456)'),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .optional()
    .isIn(['patient', 'doctor', 'pharmacy', 'efda', 'admin'])
    .withMessage('Invalid role')
];

// User login validation
const validateLogin = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Appointment validation
const validateAppointment = [
  body('doctorId')
    .notEmpty()
    .withMessage('Doctor ID is required')
    .isInt()
    .withMessage('Doctor ID must be a number'),
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Please provide a valid date'),
  body('time')
    .notEmpty()
    .withMessage('Time is required')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Please provide a valid time (HH:MM)'),
  body('type')
    .optional()
    .isIn(['virtual', 'in_person'])
    .withMessage('Invalid appointment type')
];

// Prescription validation
const validatePrescription = [
  body('patientId')
    .notEmpty()
    .withMessage('Patient ID is required')
    .isInt()
    .withMessage('Patient ID must be a number'),
  body('diagnosis')
    .trim()
    .notEmpty()
    .withMessage('Diagnosis is required'),
  body('medicines')
    .isArray()
    .withMessage('Medicines must be an array')
    .notEmpty()
    .withMessage('At least one medicine is required')
];

// Medicine validation
const validateMedicine = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Medicine name is required'),
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 0 })
    .withMessage('Quantity must be a non-negative integer'),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a non-negative number')
];

// Order validation
const validateOrder = [
  body('pharmacyId')
    .notEmpty()
    .withMessage('Pharmacy ID is required')
    .isInt()
    .withMessage('Pharmacy ID must be a number'),
  body('items')
    .isArray()
    .withMessage('Items must be an array')
    .notEmpty()
    .withMessage('At least one item is required')
];

module.exports = {
  validateRegistration,
  validateLogin,
  validateAppointment,
  validatePrescription,
  validateMedicine,
  validateOrder
};
