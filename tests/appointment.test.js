/**
 * Appointment Tests
 * Basic test suite for appointment endpoints
 */

const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../config/database');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

describe('Appointment Endpoints', () => {
  let patientToken;
  let doctorId;
  let patientId;

  beforeAll(async () => {
    // Setup test data
    await sequelize.authenticate();

    // Create test patient
    const patient = await User.create({
      name: 'Test Patient',
      email: 'apptestpatient@example.com',
      phone: '+251911234567',
      password: 'password123',
      role: 'patient'
    });
    patientId = patient.id;

    // Create test doctor
    const doctorUser = await User.create({
      name: 'Test Doctor',
      email: 'apptestdoctor@example.com',
      phone: '+251911234568',
      password: 'password123',
      role: 'doctor'
    });
    doctorId = doctorUser.id;

    await Doctor.create({
      userId: doctorId,
      specialty: 'General Medicine',
      licenseNo: 'LIC123456',
      verifiedByEfda: true
    });

    // Login to get token
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'apptestpatient@example.com',
        password: 'password123'
      });

    patientToken = loginRes.body.data.token;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/v1/patients/appointments', () => {
    it('should create an appointment successfully', async () => {
      const appointmentData = {
        doctorId,
        date: '2024-12-31',
        time: '10:00',
        type: 'in_person'
      };

      const res = await request(app)
        .post('/api/v1/patients/appointments')
        .set('Authorization', `Bearer ${patientToken}`)
        .send(appointmentData)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.doctorId).toBe(doctorId);
      expect(res.body.data.patientId).toBe(patientId);
    });
  });

  describe('GET /api/v1/patients/appointments', () => {
    it('should get patient appointments', async () => {
      const res = await request(app)
        .get('/api/v1/patients/appointments')
        .set('Authorization', `Bearer ${patientToken}`)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });
});

