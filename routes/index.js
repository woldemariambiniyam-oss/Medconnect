/**
 * Main Routes Index
 * Versioned API routes
 */

const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const patientRoutes = require('./patients');
const doctorRoutes = require('./doctors');
const pharmacyRoutes = require('./pharmacies');
const efdaRoutes = require('./efda');
const adminRoutes = require('./admin');
const paymentRoutes = require('./payments');
const notificationRoutes = require('./notifications');
const orderRoutes = require('./orders');

const API_VERSION = process.env.API_VERSION || 'v1';
const BASE_PATH = `/api/${API_VERSION}`;

// Health check route
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'MedConnect API is running',
    version: API_VERSION,
    timestamp: new Date().toISOString()
  });
});

// Mount routes
router.use(`${BASE_PATH}/auth`, authRoutes);
router.use(`${BASE_PATH}/patients`, patientRoutes);
router.use(`${BASE_PATH}/doctors`, doctorRoutes);
router.use(`${BASE_PATH}/pharmacies`, pharmacyRoutes);
router.use(`${BASE_PATH}/efda`, efdaRoutes);
router.use(`${BASE_PATH}/admin`, adminRoutes);
router.use(`${BASE_PATH}/payments`, paymentRoutes);
router.use(`${BASE_PATH}/notifications`, notificationRoutes);
router.use(`${BASE_PATH}/orders`, orderRoutes);

module.exports = router;

