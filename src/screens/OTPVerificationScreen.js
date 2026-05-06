import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Alert, Platform } from 'react-native';
import { Shield, ArrowLeft, RefreshCw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { verifyOTP, sendOTP } from '../api/smsService';
import { useUser } from '../context/UserContext';

const OTPVerificationScreen = ({ route, navigation }) => {
  const { mobileNumber } = route.params;
  const { login } = useUser();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const resendCountdown = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(resendCountdown);
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(resendCountdown);
    }
  }, [resendTimer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOTPChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus to next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all digits are entered
    const otpString = newOtp.join('');
    if (otpString.length === 6) {
      handleVerifyOTP(otpString);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = async (otpCode = otp.join('')) => {
    alert('Verify button clicked!');
    console.log('========== VERIFY OTP ==========');
    console.log('OTP Code:', otpCode);
    console.log('Mobile:', mobileNumber);
    
    if (otpCode.length !== 6) {
      alert('❌ Please enter all 6 digits of the OTP');
      return;
    }

    setLoading(true);
    try {
      const result = await verifyOTP(mobileNumber, otpCode);
      
      console.log('Verify Result:', result);
      
      if (result.success) {
        // Login user
        login(mobileNumber);
        
        alert('✅ Login Successful!\n\nWelcome to Railway App!');
        navigation.navigate('MainTabs');
      } else {
        alert(`❌ ${result.message}`);
      }
    } catch (error) {
      console.error('Verify Error:', error);
      alert('❌ Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) {
      alert(`Please wait ${resendTimer} seconds before resending`);
      return;
    }

    console.log('Resending OTP...');
    setLoading(true);
    try {
      const result = await sendOTP(mobileNumber);
      
      if (result.success) {
        setTimer(300); // Reset 5 minute timer
        setResendTimer(30); // Reset resend timer
        setCanResend(false);
        setOtp(['', '', '', '', '', '']); // Clear OTP inputs
        inputRefs.current[0]?.focus();
        
        alert(
          `✅ OTP Resent Successfully!\n\nNew OTP: ${result.demoOTP}\n\nCheck the console for the OTP code.`
        );
      } else {
        alert(`❌ ${result.message}`);
      }
    } catch (error) {
      console.error('Resend Error:', error);
      alert('❌ Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FF6B35', '#F7931E']}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Verify OTP</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={['#FFF0EB', '#FFE5D9']}
            style={styles.iconGradient}
          >
            <Shield size={48} color="#FF6B35" />
          </LinearGradient>
        </View>

        <Text style={styles.title}>Enter OTP</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit OTP to{'\n'}
          <Text style={styles.mobileNumber}>{mobileNumber}</Text>
        </Text>

        <TouchableOpacity
          style={styles.editNumber}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.editNumberText}>Edit Number</Text>
        </TouchableOpacity>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.otpInput,
                digit && styles.otpInputFilled,
                index === 0 && otp[0] === '' && styles.otpInputFirst
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleOTPChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              selectTextOnFocus
            />
          ))}
        </View>

        <View style={styles.timerContainer}>
          {timer === 0 ? (
            <Text style={styles.expiredText}>OTP Expired</Text>
          ) : (
            <Text style={styles.timerText}>
              OTP expires in <Text style={styles.timerValue}>{formatTime(timer)}</Text>
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={[
            styles.verifyButton,
            {
              backgroundColor: (loading || timer === 0) ? '#CBD5E1' : '#FF6B35',
              opacity: (loading || timer === 0) ? 0.6 : 1
            }
          ]}
          onPress={() => {
            console.log('Verify button pressed');
            handleVerifyOTP();
          }}
          disabled={loading}
          activeOpacity={0.7}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.verifyButtonText}>
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive the code?</Text>
          {canResend ? (
            <TouchableOpacity onPress={handleResendOTP} disabled={loading}>
              <Text style={styles.resendButton}>{canResend ? 'Resend OTP' : `Resend in ${resendTimer}s`}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.resendWithTimer}>
              <RefreshCw size={14} color="#94A3B8" />
              <Text style={styles.resendDisabled}>
                Resend in {resendTimer}s
              </Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 30,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 20,
    zIndex: 1,
    padding: 10,
  },
  headerContent: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 50,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  iconGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 10,
  },
  mobileNumber: {
    color: '#1E293B',
    fontWeight: '700',
  },
  editNumber: {
    alignItems: 'center',
    marginBottom: 35,
  },
  editNumberText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  otpInput: {
    width: 50,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1E293B',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  otpInputFilled: {
    borderColor: '#FF6B35',
    backgroundColor: '#FFF0EB',
  },
  otpInputFirst: {
    borderColor: '#FF6B35',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  timerText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  timerValue: {
    color: '#FF6B35',
    fontWeight: '700',
  },
  expiredText: {
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '700',
  },
  verifyButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#FF6B35',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 25,
  },
  buttonContent: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 10,
  },
  resendButton: {
    fontSize: 15,
    color: '#FF6B35',
    fontWeight: '700',
  },
  resendWithTimer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resendDisabled: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600',
  },
});

export default OTPVerificationScreen;
