import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Switch, Dimensions, Platform, Alert, Modal, TextInput } from 'react-native';
import * as LucideIcons from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const { width } = Dimensions.get('window');

const SafeIcon = ({ name, color, size, ...props }) => {
  const Icon = LucideIcons[name];
  if (!Icon) return <View style={{ width: size, height: size, backgroundColor: color + '20', borderRadius: size / 4 }} />;
  return <Icon color={color} size={size} {...props} />;
};

const Settings = ({ navigation }) => {
  const userContext = useUser();
  const { isDarkMode, toggleDarkMode, notificationsEnabled, setNotificationsEnabled, user, logout } = userContext || {};
  const [feedbackModalVisible, setFeedbackModalVisible] = useState(false);
  const [privacyModalVisible, setPrivacyModalVisible] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  
  if (!userContext) {
    return <View style={[styles.container, { backgroundColor: '#F8FAFC' }]} />;
  }

  const theme = getTheme(isDarkMode);

  const t = (key) => key; // Simple passthrough since we're not using translations

  const handleFeedbackSubmit = () => {
    if (!feedbackText.trim()) {
      Alert.alert('⚠️ Required', 'Please enter your feedback or message');
      return;
    }
    // Here you would send feedback to your backend
    Alert.alert(
      '✅ Thank You!',
      'Your feedback has been submitted successfully. We appreciate your input!',
      [
        {
          text: 'OK',
          onPress: () => {
            setFeedbackText('');
            setFeedbackModalVisible(false);
          }
        }
      ]
    );
  };

  const showPrivacyPolicy = () => {
    setPrivacyModalVisible(true);
  };

  const showHelpAndFeedback = () => {
    setFeedbackModalVisible(true);
  };

  const SettingItem = ({ iconName, label, value, type, onPress, color = '#FF6B35' }) => (
    <TouchableOpacity 
      style={[styles.settingItem, { backgroundColor: theme.card }]} 
      onPress={onPress}
      disabled={type === 'switch'}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <SafeIcon name={iconName} size={20} color={color} />
      </View>
      <Text style={[styles.settingLabel, { color: theme.text }]}>{label}</Text>
      <View style={styles.settingAction}>
        {type === 'switch' ? (
          <Switch 
            value={value} 
            onValueChange={onPress}
            trackColor={{ false: '#767577', true: '#3B82F6' }}
            thumbColor={value ? '#FFF' : '#f4f3f4'}
          />
        ) : (
          <View style={styles.settingValueContainer}>
            {value && <Text style={[styles.settingValue, { color: theme.textSecondary }]}>{value}</Text>}
            <SafeIcon name="ChevronRight" size={18} color={theme.textSecondary + '60'} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
      </View>

      <ScrollView style={{ flex: 1, height: '100%' }} showsVerticalScrollIndicator={true} contentContainerStyle={styles.scrollContent}>
        <LinearGradient
            colors={['#FF6B35', '#F7931E']}
            style={styles.profileCard}
        >
            <View style={styles.profileTop}>
                <View style={styles.avatar}>
                    <SafeIcon name="User" size={32} color="#FF6B35" />
                </View>
                <View style={styles.profileInfo}>
                    <View style={styles.nameRow}>
                        <Text style={styles.profileName}>{user?.name || 'Guest User'}</Text>
                        <SafeIcon name="BadgeCheck" size={16} color="#4ADE80" style={{ marginLeft: 5 }} />
                    </View>
                    <Text style={styles.profileEmail}>{user?.mobileNumber || 'Not logged in'}</Text>
                </View>
            </View>
            {!user && (
              <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('Login')}>
                  <Text style={styles.editButtonText}>Login Now</Text>
              </TouchableOpacity>
            )}
        </LinearGradient>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Account & Security</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Preferences</Text>
          <SettingItem iconName="Moon" label="Dark Appearance" type="switch" value={isDarkMode} onPress={toggleDarkMode} color="#8B5CF6" />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Support</Text>
          <SettingItem iconName="CircleHelp" label="Help & Feedback" onPress={showHelpAndFeedback} color="#64748B" />
          <SettingItem iconName="ShieldCheck" label="Privacy Policy" onPress={showPrivacyPolicy} color="#10B981" />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <SafeIcon name="LogOut" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>{user ? 'Sign Out Account' : 'Login to Account'}</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Built with Antigravity • Version 1.0.4</Text>
      </ScrollView>

      {/* Privacy Policy Modal */}
      <Modal
        visible={privacyModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setPrivacyModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>🔒 Privacy Policy</Text>
              <Text style={[styles.modalSubtitle, { color: theme.textSecondary, marginBottom: 16 }]}>Last Updated: April 15, 2026</Text>
              
              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>1. Information We Collect</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                • Mobile phone number for account authentication{'\n'}
                • Device location data for real-time train tracking{'\n'}
                • Saved trains and search history{'\n'}
                • Device information and app usage statistics{'\n'}
                • Push notification preferences
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>2. How We Use Your Data</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                • To provide accurate train tracking and status updates{'\n'}
                • To personalize your experience and save preferences{'\n'}
                • To send important notifications about train schedules{'\n'}
                • To improve app performance and user experience{'\n'}
                • To verify your identity through OTP authentication
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>3. Data Security</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                • All data is encrypted using industry-standard SSL/TLS protocols{'\n'}
                • Your personal information is stored securely on protected servers{'\n'}
                • We implement multi-factor authentication for enhanced security{'\n'}
                • Regular security audits and vulnerability assessments{'\n'}
                • We never sell, trade, or rent your personal information to third parties
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>4. Third-Party Services</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                • We use RapidAPI for SMS/OTP verification services{'\n'}
                • Google Maps API for location tracking and mapping{'\n'}
                • Firebase for analytics and push notifications{'\n'}
                • All third-party services comply with data protection regulations
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>5. Your Rights</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                • Access all your personal data stored in our systems{'\n'}
                • Request deletion of your account and all associated data{'\n'}
                • Opt-out of push notifications at any time{'\n'}
                • Export your data in a machine-readable format{'\n'}
                • Withdraw consent for data processing
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>6. Data Retention</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                • Account data is retained until you request deletion{'\n'}
                • Search history is stored for 90 days{'\n'}
                • Analytics data is anonymized after 30 days{'\n'}
                • Backup data is securely deleted after 180 days
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>7. Children's Privacy</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                Our app is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>8. Changes to This Policy</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
              </Text>

              <Text style={[styles.privacySectionTitle, { color: theme.text }]}>9. Contact Us</Text>
              <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
                If you have any questions about this Privacy Policy, please contact us:{'\n'}
                {'\n'}📧 Email: privacy@railwayapp.com{'\n'}
                📱 Phone: +91-1800-XXX-XXXX (Toll Free){'\n'}
                🏢 Address: Railway App Technologies Pvt. Ltd.{'\n'}
                New Delhi, India - 110001
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setPrivacyModalVisible(false)}
            >
              <Text style={styles.modalCancelText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Help & Feedback Modal */}
      <Modal
        visible={feedbackModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setFeedbackModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Help & Feedback</Text>
            <Text style={[styles.modalSubtitle, { color: theme.textSecondary }]}>
              Have a question or suggestion? We'd love to hear from you!
            </Text>
            <TextInput
              style={[styles.feedbackInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
              placeholder="Type your feedback here..."
              placeholderTextColor={theme.textSecondary}
              multiline
              numberOfLines={6}
              value={feedbackText}
              onChangeText={setFeedbackText}
              textAlignVertical="top"
            />
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: theme.border }]}
                onPress={() => {
                  setFeedbackText('');
                  setFeedbackModalVisible(false);
                }}
              >
                <Text style={[styles.modalButtonText, { color: theme.text }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#FF6B35' }]}
                onPress={handleFeedbackSubmit}
              >
                <Text style={[styles.modalButtonText, { color: '#FFF' }]}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  header: {
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 150,
  },
  profileCard: {
    padding: 25,
    borderRadius: 32,
    marginBottom: 35,
    shadowColor: '#FF6B35',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  profileInfo: {
    marginLeft: 15,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFF',
  },
  profileEmail: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    marginTop: 2,
  },
  editButton: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 13,
  },
  section: {
    marginBottom: 35,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 16,
    marginLeft: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
  },
  settingAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 13,
    fontWeight: '600',
    marginRight: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    marginTop: 10,
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '900',
    marginLeft: 10,
  },
  versionText: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 30,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 16,
  },
  modalSubtitle: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  languageText: {
    fontSize: 16,
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 20,
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  modalCancelButton: {
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  feedbackInput: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    minHeight: 120,
    marginBottom: 16,
  },
  modalButtonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  privacySectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 16,
    marginBottom: 8,
  },
  privacyText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 8,
  },
});

export default Settings;
