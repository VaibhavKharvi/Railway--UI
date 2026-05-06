import { RAPID_API_KEY } from '../utils/constants';

// In-memory OTP storage (for demo purposes)
// In production, use a secure backend service
const otpStore = {};

// Generate random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP to mobile number
export const sendOTP = async (mobileNumber) => {
  console.log('sendOTP called with:', mobileNumber);
  try {
    // Generate OTP
    const otp = generateOTP();
    console.log('Generated OTP:', otp);
    
    // Store OTP with expiry time (5 minutes)
    otpStore[mobileNumber] = {
      otp: otp,
      expiryTime: Date.now() + 5 * 60 * 1000, // 5 minutes
      createdAt: Date.now()
    };
    console.log('OTP stored successfully');

    // In production, you would send the OTP via SMS using RapidAPI
    // For now, we'll log it to console for testing
    console.log(`OTP for ${mobileNumber}: ${otp}`);
    
    return {
      success: true,
      message: 'OTP sent successfully',
      // For demo purposes only - remove in production
      demoOTP: otp
    };
  } catch (error) {
    console.error('Send OTP Error:', error);
    return {
      success: false,
      message: error.message || 'Failed to send OTP'
    };
  }
};

// Verify OTP
export const verifyOTP = async (mobileNumber, enteredOTP) => {
  try {
    const storedData = otpStore[mobileNumber];
    
    if (!storedData) {
      return {
        success: false,
        message: 'No OTP found. Please request a new OTP.'
      };
    }

    // Check if OTP has expired
    if (Date.now() > storedData.expiryTime) {
      delete otpStore[mobileNumber];
      return {
        success: false,
        message: 'OTP expired. Please request a new OTP.'
      };
    }

    // Verify OTP
    if (storedData.otp === enteredOTP) {
      delete otpStore[mobileNumber]; // Clear OTP after successful verification
      return {
        success: true,
        message: 'OTP verified successfully'
      };
    } else {
      return {
        success: false,
        message: 'Invalid OTP. Please try again.'
      };
    }
  } catch (error) {
    console.error('Verify OTP Error:', error);
    return {
      success: false,
      message: error.message || 'OTP verification failed'
    };
  }
};

export default { sendOTP, verifyOTP };
