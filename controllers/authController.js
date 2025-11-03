/**
 * Authentication Controller
 * Handle user registration, login, and profile management
 */

const asyncHandler = require('express-async-handler');
const { generateToken } = require('../utils/jwt');
const { sendWelcomeEmail, sendPasswordResetEmail } = require('../utils/email');
const { AppError } = require('../middleware/errorHandler');
const { ROLES } = require('../config/constants');
const User = require('../models/User');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Pharmacy = require('../models/Pharmacy');
const crypto = require('crypto');

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new user
 * @access  Public
 */
const register = asyncHandler(async (req, res, next) => {
  const { name, email, phone, password, role = 'patient', ...additionalData } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return next(new AppError('User with this email already exists', 400));
  }

  // Create user
  const user = await User.create({
    name,
    email,
    phone,
    password,
    role,
    verified: role === ROLES.PATIENT || role === ROLES.ADMIN // Auto-verify patients and admins, others need EFDA verification
  });


  // Create role-specific profile
  if (role === ROLES.PATIENT) {
    await Patient.create({
      userId: user.id,
      ...additionalData
    });
  } else if (role === ROLES.DOCTOR) {
    if (!additionalData.specialty || !additionalData.licenseNo) {
      return next(new AppError('Specialty and license number are required for doctors', 400));
    }
    await Doctor.create({
      userId: user.id,
      specialty: additionalData.specialty,
      licenseNo: additionalData.licenseNo,
      bio: additionalData.bio,
      consultationFee: additionalData.consultationFee
    });
  } else if (role === ROLES.PHARMACY) {
    if (!additionalData.name || !additionalData.address || !additionalData.licenseNo) {
      return next(new AppError('Name, address, and license number are required for pharmacies', 400));
    }
    await Pharmacy.create({
      userId: user.id,
      name: additionalData.name,
      address: additionalData.address,
      licenseNo: additionalData.licenseNo,
      latitude: additionalData.latitude,
      longitude: additionalData.longitude
    });
  }

  // Generate token
  const token = generateToken({ id: user.id, role: user.role });

  // Send welcome email (async, don't wait)
  sendWelcomeEmail(user.email, user.name).catch(console.error);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        verified: user.verified
      },
      token
    }
  });
});

/**
 * @route   POST /api/v1/auth/login
 * @desc    Login user
 * @access  Public
 */
const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Find user
  const user = await User.findOne({ where: { email } });
  if (!user) {
    return next(new AppError('Invalid credentials', 401));
  }

  // Check password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return next(new AppError('Invalid credentials', 401));
  }

  // Generate token
  const token = generateToken({ id: user.id, role: user.role });

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        verified: user.verified
      },
      token
    }
  });
});

/**
 * @route   GET /api/v1/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
const getMe = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const user = await User.findByPk(userId, {
    attributes: { exclude: ['password'] }
  });

  // Get role-specific profile
  let profile = null;
  if (user.role === ROLES.PATIENT) {
    profile = await Patient.findOne({ where: { userId }, include: [{ model: User, as: 'user' }] });
  } else if (user.role === ROLES.DOCTOR) {
    profile = await Doctor.findOne({ where: { userId }, include: [{ model: User, as: 'user' }] });
  } else if (user.role === ROLES.PHARMACY) {
    profile = await Pharmacy.findOne({ where: { userId }, include: [{ model: User, as: 'pharmacy' }] });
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
 * @route   PUT /api/v1/auth/profile
 * @desc    Update user profile
 * @access  Private
 */
const updateProfile = asyncHandler(async (req, res, next) => {
  const userId = req.user.id;
  const { name, phone, password, ...additionalData } = req.body;

  const user = await User.findByPk(userId);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Update user basic info
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (password) user.password = password; // Will be hashed by model hook

  await user.save();

  // Update role-specific profile
  if (user.role === ROLES.PATIENT) {
    const patient = await Patient.findOne({ where: { userId } });
    if (patient) {
      await patient.update(additionalData);
    }
  } else if (user.role === ROLES.DOCTOR) {
    const doctor = await Doctor.findOne({ where: { userId } });
    if (doctor) {
      await doctor.update(additionalData);
    }
  } else if (user.role === ROLES.PHARMACY) {
    const pharmacy = await Pharmacy.findOne({ where: { userId } });
    if (pharmacy) {
      await pharmacy.update(additionalData);
    }
  }

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    }
  });
});

/**
 * @route   POST /api/v1/auth/forgot-password
 * @desc    Request password reset
 * @access  Public
 */
const forgotPassword = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) {
    // Don't reveal if user exists
    return res.json({
      success: true,
      message: 'If email exists, password reset link has been sent'
    });
  }

  // Generate reset token (in production, store this in database with expiry)
  const resetToken = crypto.randomBytes(32).toString('hex');
  // Hash token before storing (would be stored in database)
  const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

  // TODO: Store resetToken in database with expiry time (add passwordResetToken field to User model)

  // Send email with reset link
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3001'}/reset-password?token=${resetToken}`;
  
  try {
    await sendPasswordResetEmail(user.email, {
      name: user.name,
      resetUrl
    });
  } catch (error) {
    console.error('Error sending password reset email:', error);
  }

  res.json({
    success: true,
    message: 'Password reset email sent if account exists'
  });
});

/**
 * @route   POST /api/v1/auth/reset-password
 * @desc    Reset password with token
 * @access  Public
 */
const resetPassword = asyncHandler(async (req, res, next) => {
  const { token, password } = req.body;

  if (!token || !password) {
    return next(new AppError('Token and password are required', 400));
  }

  // Hash token to compare with stored value
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  // TODO: Find user by reset token and check expiry
  // const user = await User.findOne({
  //   where: {
  //     passwordResetToken: hashedToken,
  //     passwordResetExpires: { [Op.gt]: Date.now() }
  //   }
  // });

  // For now, return error - implement token storage in database
  return next(new AppError('Password reset token validation not implemented. Please contact support.', 400));

  // TODO: Update password and clear reset token
  // user.password = password;
  // user.passwordResetToken = null;
  // user.passwordResetExpires = null;
  // await user.save();

  // res.json({
  //   success: true,
  //   message: 'Password reset successful'
  // });
});

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  forgotPassword,
  resetPassword
};
