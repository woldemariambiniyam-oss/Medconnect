/**
 * Prescription Model
 * Digital prescriptions issued by doctors
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const Prescription = sequelize.define('Prescription', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  doctorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    },
    field: 'doctor_id'
  },
  patientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    },
    field: 'patient_id'
  },
  appointmentId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'appointments',
      key: 'id'
    },
    field: 'appointment_id'
  },
  diagnosis: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  medicines: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: []
  },
  instructions: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  dateIssued: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'date_issued'
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'prescriptions'
});

// Define associations (will be set up in models/index.js to avoid circular dependency)

module.exports = Prescription;

