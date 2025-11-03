/**
 * API Service
 * Axios configuration and API endpoints
 */

import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message = error.response.data?.message || 'An error occurred';
      
      // Handle 401 Unauthorized
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        toast.error('Session expired. Please login again.');
      } else {
        toast.error(message);
      }
    } else {
      toast.error('Network error. Please check your connection.');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data)
};

// Patient API
export const patientAPI = {
  searchDoctors: (params) => api.get('/patients/doctors', { params }),
  bookAppointment: (data) => api.post('/patients/appointments', data),
  getAppointments: (params) => api.get('/patients/appointments', { params }),
  getPrescriptions: () => api.get('/patients/prescriptions'),
  searchPharmacies: (params) => api.get('/patients/pharmacies', { params }),
  checkMedicineAvailability: (pharmacyId, params) => 
    api.get(`/patients/pharmacies/${pharmacyId}/medicines`, { params })
};

// Doctor API
export const doctorAPI = {
  getAppointments: (params) => api.get('/doctors/appointments', { params }),
  updateAppointment: (id, data) => api.put(`/doctors/appointments/${id}`, data),
  issuePrescription: (data) => api.post('/doctors/prescriptions', data),
  getPrescriptions: (params) => api.get('/doctors/prescriptions', { params }),
  getPatientHistory: (patientId) => api.get(`/doctors/patients/${patientId}/history`)
};

// Pharmacy API
export const pharmacyAPI = {
  getInventory: (params) => api.get('/pharmacies/inventory', { params }),
  addMedicine: (data) => api.post('/pharmacies/inventory', data),
  updateMedicine: (id, data) => api.put(`/pharmacies/inventory/${id}`, data),
  deleteMedicine: (id) => api.delete(`/pharmacies/inventory/${id}`),
  getOrders: (params) => api.get('/pharmacies/orders', { params }),
  updateOrder: (id, data) => api.put(`/pharmacies/orders/${id}`, data),
  getSalesReport: (params) => api.get('/pharmacies/reports/sales', { params }),
  getInventoryReport: () => api.get('/pharmacies/reports/inventory')
};

// Order API
export const orderAPI = {
  createOrder: (data) => api.post('/orders', data),
  getOrders: (params) => api.get('/orders', { params }),
  getOrderById: (id) => api.get(`/orders/${id}`)
};

// Payment API
export const paymentAPI = {
  initialize: (data) => api.post('/payments/initialize', data),
  verify: (data) => api.post('/payments/verify', data),
  getHistory: () => api.get('/payments/history')
};

// Notification API
export const notificationAPI = {
  getNotifications: (params) => api.get('/notifications', { params }),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`)
};

// EFDA API
export const efdaAPI = {
  getPendingDoctors: () => api.get('/efda/doctors/pending'),
  verifyDoctor: (id) => api.put(`/efda/doctors/${id}/verify`),
  getPendingPharmacies: () => api.get('/efda/pharmacies/pending'),
  verifyPharmacy: (id) => api.put(`/efda/pharmacies/${id}/verify`)
};

// Admin API
export const adminAPI = {
  getUsers: (params) => api.get('/admin/users', { params }),
  getUserById: (id) => api.get(`/admin/users/${id}`),
  suspendUser: (id) => api.put(`/admin/users/${id}/suspend`),
  activateUser: (id) => api.put(`/admin/users/${id}/activate`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getAnalytics: () => api.get('/admin/analytics'),
  getLogs: () => api.get('/admin/logs'),
  createBackup: () => api.post('/admin/backup')
};

export default api;

