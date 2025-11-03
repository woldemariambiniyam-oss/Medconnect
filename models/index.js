/**
 * Models Index
 * Export all models and sync database
 */

const User = require('./User');
const Patient = require('./Patient');
const Doctor = require('./Doctor');
const Pharmacy = require('./Pharmacy');
const Appointment = require('./Appointment');
const Prescription = require('./Prescription');
const Medicine = require('./Medicine');
const Order = require('./Order');
const Payment = require('./Payment');
const Notification = require('./Notification');

// Define all model associations (to avoid circular dependencies)
// User associations
User.hasOne(Patient, { foreignKey: 'userId', as: 'patient' });
User.hasOne(Doctor, { foreignKey: 'userId', as: 'doctor' });
User.hasOne(Pharmacy, { foreignKey: 'userId', as: 'pharmacy' });

Patient.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Doctor.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Pharmacy.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Appointment associations
Appointment.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });
Appointment.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

// Prescription associations
Prescription.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });
Prescription.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });

// Medicine associations
Medicine.belongsTo(Pharmacy, { foreignKey: 'pharmacyId', as: 'pharmacy' });
Pharmacy.hasMany(Medicine, { foreignKey: 'pharmacyId', as: 'medicines' });

// Order associations
Order.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });
Order.belongsTo(Pharmacy, { foreignKey: 'pharmacyId', as: 'pharmacy' });
Order.belongsTo(Prescription, { foreignKey: 'prescriptionId', as: 'prescription' });

// Payment associations
Payment.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
Order.hasMany(Payment, { foreignKey: 'orderId', as: 'payments' });

// Notification associations
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });

// Sync database models
const syncModels = async (force = false) => {
  try {
    await User.sync({ force });
    await Patient.sync({ force });
    await Doctor.sync({ force });
    await Pharmacy.sync({ force });
    await Appointment.sync({ force });
    await Prescription.sync({ force });
    await Medicine.sync({ force });
    await Order.sync({ force });
    await Payment.sync({ force });
    await Notification.sync({ force });
    console.log('✅ Database models synchronized successfully.');
  } catch (error) {
    console.error('❌ Error synchronizing models:', error);
    throw error;
  }
};

module.exports = {
  User,
  Patient,
  Doctor,
  Pharmacy,
  Appointment,
  Prescription,
  Medicine,
  Order,
  Payment,
  Notification,
  syncModels
};

