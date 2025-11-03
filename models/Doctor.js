/**
 * Doctor Model
 * Additional doctor-specific information
 */

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const Doctor = sequelize.define('Doctor', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    references: {
      model: User,
      key: 'id'
    },
    field: 'user_id'
  },
  specialty: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  licenseNo: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    field: 'license_no'
  },
  verifiedByEfda: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'verified_by_efda'
  },
  bio: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  consultationFee: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0.00,
    field: 'consultation_fee'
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
  tableName: 'doctors'
});

// Define associations (will be set up in models/index.js to avoid circular dependency)

module.exports = Doctor;

