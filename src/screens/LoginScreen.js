import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Alert, Platform } from 'react-native';
import { Phone, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { sendOTP } from '../api/smsService';
import { useUser } from '../context/UserContext';

const LoginScreen = ({ navigation }) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const validateMobileNumber = (number) => {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(number);
  };

  const handleSendOTP = async () => {
    alert('handleSendOTP function called!');
    console.log('Send OTP clicked');
    console.log('Mobile Number:', mobileNumber);
    console.log('Agreed to Terms:', agreedToTerms);
    
    if (!mobileNumber) {
      alert('❌ Please enter your mobile number');
      return;
    }

    if (!validateMobileNumber(mobileNumber)) {
      alert('❌ Invalid number!\n\nPlease enter a valid 10-digit Indian mobile number\nExample: 9876543210');
      return;
    }

    if (!agreedToTerms) {
      alert('⚠️ Required\n\nPlease check the box to agree to Terms & Conditions');
      return;
    }

    console.log('✅ Validation passed, sending OTP...');
    setLoading(true);
    try {
      const result = await sendOTP(`+91${mobileNumber}`);
      
      console.log('OTP Result:', result);
      
      if (result.success) {
        alert(
          `✅ OTP Sent Successfully!\n\nYour OTP is: ${result.demoOTP}\n\nClick OK to continue to verification.`
        );
        navigation.navigate('OTPVerification', { 
          mobileNumber: `+91${mobileNumber}` 
        });
      } else {
        alert(`❌ Error: ${result.message || 'Failed to send OTP'}`);
      }
    } catch (error) {
      console.error('Send OTP Error:', error);
      alert('❌ Failed to send OTP. Please try again.');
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
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Railway Tracker</Text>
          <Text style={styles.headerSubtitle}>Track Your Train in Real-Time</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={['#FFF0EB', '#FFE5D9']}
            style={styles.iconGradient}
          >
            <Phone size={48} color="#FF6B35" />
          </LinearGradient>
        </View>

        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number to continue
        </Text>

        <View style={styles.inputContainer}>
          <View style={styles.countryCode}>
            <Text style={styles.countryCodeText}>+91</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit mobile number"
            placeholderTextColor="#94A3B8"
            keyboardType="phone-pad"
            maxLength={10}
            value={mobileNumber}
            onChangeText={(text) => {
              // Only allow numbers
              const cleaned = text.replace(/[^0-9]/g, '');
              setMobileNumber(cleaned);
            }}
            autoFocus
          />
        </View>

        <View style={styles.termsHint}>
          <Text style={styles.termsHintText}>📱 Enter your number and check the box below</Text>
        </View>

        <TouchableOpacity
          style={styles.termsContainer}
          onPress={() => setAgreedToTerms(!agreedToTerms)}
        >
          <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
            {agreedToTerms && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms & Conditions</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: (!mobileNumber || !agreedToTerms || loading) ? '#CBD5E1' : '#FF6B35',
              opacity: loading ? 0.6 : 1
            }
          ]}
          onPress={() => {
            console.log('========== BUTTON PRESSED ==========');
            console.log('Mobile:', mobileNumber);
            console.log('Terms:', agreedToTerms);
            console.log('Loading:', loading);
            handleSendOTP();
          }}
          disabled={loading}
          activeOpacity={0.7}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>
              {loading ? 'Sending...' : 'Send OTP'}
            </Text>
            <ArrowRight size={20} color="#FFF" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.skipText}>Skip for now (Demo Mode)</Text>
        </TouchableOpacity>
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
    paddingBottom: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 8,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 50,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  iconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
  },
  termsHint: {
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  termsHintText: {
    fontSize: 13,
    color: '#FF6B35',
    fontWeight: '600',
    textAlign: 'center',
  },
  countryCode: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#FFF0EB',
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
  },
  countryCodeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
  input: {
    flex: 1,
    paddingVertical: 18,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#1E293B',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 30,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  checkmark: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
  },
  termsLink: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  button: {
    borderRadius: 16,
    shadowColor: '#FF6B35',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 20,
    overflow: 'hidden',
  },
  buttonContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  skipButton: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  skipText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default LoginScreen;
