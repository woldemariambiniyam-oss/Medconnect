/**
 * Application Constants
 */

module.exports = {
  // User Roles
  ROLES: {
    PATIENT: 'patient',
    DOCTOR: 'doctor',
    PHARMACY: 'pharmacy',
    EFDA: 'efda',
    ADMIN: 'admin'
  },

  // Appointment Status
  APPOINTMENT_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  },

  // Appointment Type
  APPOINTMENT_TYPE: {
    VIRTUAL: 'virtual',
    IN_PERSON: 'in_person'
  },

  // Order Status
  ORDER_STATUS: {
    PENDING: 'pending',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
  },

  // Payment Status
  PAYMENT_STATUS: {
    PENDING: 'pending',
    COMPLETED: 'completed',
    FAILED: 'failed',
    REFUNDED: 'refunded'
  },

  // Notification Types
  NOTIFICATION_TYPE: {
    APPOINTMENT: 'appointment',
    PRESCRIPTION: 'prescription',
    PAYMENT: 'payment',
    ORDER: 'order',
    SYSTEM: 'system'
  },

  // Email Templates
  EMAIL_TEMPLATES: {
    WELCOME: 'welcome',
    APPOINTMENT_CONFIRMED: 'appointment_confirmed',
    PRESCRIPTION_ISSUED: 'prescription_issued',
    PAYMENT_SUCCESS: 'payment_success',
    ORDER_PLACED: 'order_placed'
  }
};

