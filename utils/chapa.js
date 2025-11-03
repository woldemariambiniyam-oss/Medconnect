/**
 * Chapa Payment Gateway Integration
 * Handle payment processing via Chapa API
 */

const axios = require('axios');
require('dotenv').config();

const CHAPA_BASE_URL = process.env.CHAPA_BASE_URL || 'https://api.chapa.co/v1';
const CHAPA_SECRET_KEY = process.env.CHAPA_SECRET_KEY;

/**
 * Initialize payment transaction
 * @param {Object} paymentData - Payment details
 * @returns {Object} Payment initialization response
 */
const initializePayment = async (paymentData) => {
  try {
    const {
      amount,
      email,
      firstName,
      lastName,
      phone,
      currency = 'ETB',
      txRef,
      callbackUrl,
      returnUrl
    } = paymentData;

    const response = await axios.post(
      `${CHAPA_BASE_URL}/transaction/initialize`,
      {
        amount: amount.toString(),
        currency,
        email,
        first_name: firstName,
        last_name: lastName,
        phone_number: phone,
        tx_ref: txRef,
        callback_url: callbackUrl,
        return_url: returnUrl,
        customization: {
          title: 'MedConnect Payment',
          description: 'Payment for medical services and medicines'
        }
      },
      {
        headers: {
          Authorization: `Bearer ${CHAPA_SECRET_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data.status === 'success') {
      return {
        success: true,
        checkoutUrl: response.data.data.checkout_url,
        txRef: response.data.data.tx_ref
      };
    } else {
      throw new Error('Payment initialization failed');
    }
  } catch (error) {
    console.error('❌ Chapa payment error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Failed to initialize payment');
  }
};

/**
 * Verify payment transaction
 * @param {String} txRef - Transaction reference
 * @returns {Object} Payment verification response
 */
const verifyPayment = async (txRef) => {
  try {
    const response = await axios.get(
      `${CHAPA_BASE_URL}/transaction/verify/${txRef}`,
      {
        headers: {
          Authorization: `Bearer ${CHAPA_SECRET_KEY}`
        }
      }
    );

    if (response.data.status === 'success') {
      return {
        success: true,
        paymentData: response.data.data
      };
    } else {
      return {
        success: false,
        message: 'Payment verification failed'
      };
    }
  } catch (error) {
    console.error('❌ Chapa verification error:', error.response?.data || error.message);
    throw new Error('Failed to verify payment');
  }
};

module.exports = {
  initializePayment,
  verifyPayment
};

