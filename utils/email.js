/**
 * Email Utility
 * Nodemailer configuration for sending emails
 */

const nodemailer = require('nodemailer');
require('dotenv').config();

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Send email
 * @param {String} to - Recipient email
 * @param {String} subject - Email subject
 * @param {String} html - Email HTML content
 * @param {String} text - Email plain text content
 */
const sendEmail = async (to, subject, html, text = '') => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'MedConnect <noreply@medconnect.com>',
      to,
      subject,
      text,
      html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

/**
 * Send welcome email
 * @param {String} email - User email
 * @param {String} name - User name
 */
const sendWelcomeEmail = async (email, name) => {
  const subject = 'Welcome to MedConnect!';
  const html = `
    <h2>Welcome to MedConnect, ${name}!</h2>
    <p>Thank you for joining our platform. We're here to help connect you with healthcare services in Ethiopia.</p>
    <p>Your account has been successfully created.</p>
    <p>Best regards,<br>The MedConnect Team</p>
  `;

  return await sendEmail(email, subject, html);
};

/**
 * Send appointment confirmation email
 * @param {String} email - Patient email
 * @param {Object} appointmentData - Appointment details
 */
const sendAppointmentConfirmation = async (email, appointmentData) => {
  const subject = 'Appointment Confirmed - MedConnect';
  const html = `
    <h2>Appointment Confirmed</h2>
    <p>Your appointment has been confirmed.</p>
    <p><strong>Doctor:</strong> ${appointmentData.doctorName}</p>
    <p><strong>Date:</strong> ${appointmentData.date}</p>
    <p><strong>Time:</strong> ${appointmentData.time}</p>
    <p><strong>Type:</strong> ${appointmentData.type}</p>
    <p>Best regards,<br>The MedConnect Team</p>
  `;

  return await sendEmail(email, subject, html);
};

/**
 * Send prescription notification email
 * @param {String} email - Patient email
 * @param {Object} prescriptionData - Prescription details
 */
const sendPrescriptionNotification = async (email, prescriptionData) => {
  const subject = 'New Prescription Issued - MedConnect';
  const html = `
    <h2>New Prescription Available</h2>
    <p>A new prescription has been issued for you.</p>
    <p><strong>Doctor:</strong> ${prescriptionData.doctorName}</p>
    <p><strong>Diagnosis:</strong> ${prescriptionData.diagnosis}</p>
    <p><strong>Date:</strong> ${prescriptionData.date}</p>
    <p>You can view your prescription in the app and search for pharmacies with available medicines.</p>
    <p>Best regards,<br>The MedConnect Team</p>
  `;

  return await sendEmail(email, subject, html);
};

/**
 * Send payment confirmation email
 * @param {String} email - User email
 * @param {Object} paymentData - Payment details
 */
const sendPaymentConfirmation = async (email, paymentData) => {
  const subject = 'Payment Successful - MedConnect';
  const html = `
    <h2>Payment Successful</h2>
    <p>Your payment has been processed successfully.</p>
    <p><strong>Amount:</strong> ETB ${paymentData.amount}</p>
    <p><strong>Transaction Reference:</strong> ${paymentData.transactionRef}</p>
    <p><strong>Date:</strong> ${paymentData.date}</p>
    <p>Thank you for using MedConnect!</p>
    <p>Best regards,<br>The MedConnect Team</p>
  `;

  return await sendEmail(email, subject, html);
};

/**
 * Send password reset email
 * @param {String} email - User email
 * @param {Object} resetData - Reset link data
 */
const sendPasswordResetEmail = async (email, resetData) => {
  const subject = 'Password Reset Request - MedConnect';
  const html = `
    <h2>Password Reset Request</h2>
    <p>Hello ${resetData.name},</p>
    <p>You requested a password reset. Click the link below to reset your password:</p>
    <p><a href="${resetData.resetUrl}" style="background-color: #0284c7; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a></p>
    <p>If you didn't request this, please ignore this email.</p>
    <p>This link will expire in 1 hour.</p>
    <p>Best regards,<br>The MedConnect Team</p>
  `;

  return await sendEmail(email, subject, html);
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendAppointmentConfirmation,
  sendPrescriptionNotification,
  sendPaymentConfirmation,
  sendPasswordResetEmail
};

