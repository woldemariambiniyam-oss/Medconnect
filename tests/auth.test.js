/**
 * Authentication Tests
 * Basic test suite for authentication endpoints
 */

const request = require('supertest');
const app = require('../app');
const { sequelize } = require('../config/database');
const User = require('../models/User');

describe('Authentication Endpoints', () => {
  beforeAll(async () => {
    // Connect to test database
    await sequelize.authenticate();
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/auth/register', () => {
    it('should register a new patient successfully', async () => {
      const userData = {
        name: 'Test Patient',
        email: 'testpatient@example.com',
        phone: '+251911234567',
        password: 'password123',
        role: 'patient'
      };

      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(userData)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe(userData.email);
      expect(res.body.data.token).toBeDefined();
    });

    it('should return error for duplicate email', async () => {
      const userData = {
        name: 'Test Patient 2',
        email: 'testpatient@example.com',
        phone: '+251911234568',
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(userData)
        .expect(400);

      expect(res.body.success).toBe(false);
    });

    it('should return validation error for invalid data', async () => {
      const userData = {
        name: '',
        email: 'invalid-email',
        password: '123'
      };

      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(userData)
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('should login successfully with valid credentials', async () => {
      const loginData = {
        email: 'testpatient@example.com',
        password: 'password123'
      };

      const res = await request(app)
        .post('/api/v1/auth/login')
        .send(loginData)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeDefined();
      expect(res.body.data.user.email).toBe(loginData.email);
    });

    it('should return error for invalid credentials', async () => {
      const loginData = {
        email: 'testpatient@example.com',
        password: 'wrongpassword'
      };

      const res = await request(app)
        .post('/api/v1/auth/login')
        .send(loginData)
        .expect(401);

      expect(res.body.success).toBe(false);
    });
  });
});

