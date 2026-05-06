import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { Search, Train, MapPin, ArrowDownUp, CreditCard, Ticket, Calendar, Route } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const HomeScreen = ({ navigation }) => {
  const userContext = useUser();
  const { isDarkMode } = userContext || {};
  const theme = getTheme(isDarkMode);

  const [activeTab, setActiveTab] = useState('Spot'); // 'Spot', 'PNR', 'Route'
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [spotTrain, setSpotTrain] = useState('');
  const [pnrNumber, setPnrNumber] = useState('');

  const swapStations = () => {
    const temp = fromStation;
    setFromStation(toStation);
    setToStation(temp);
  };

  const handleSearchTrains = () => {
    navigation.navigate('TrainAvailability', { query: `${fromStation} to ${toStation}` });
  };

  const Tabs = () => (
    <View style={[styles.tabContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
       {['Spot', 'PNR', 'Route'].map((tab) => (
         <TouchableOpacity 
           key={tab}
           style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
           onPress={() => setActiveTab(tab)}
         >
           <Text style={[styles.tabText, { color: activeTab === tab ? '#FFF' : theme.textSecondary }]}>
             {tab}
           </Text>
         </TouchableOpacity>
       ))}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={isDarkMode ? ['#1e293b', '#0f172a'] : ['#FF6B35', '#F7931E']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Where is my Train?</Text>
          <Text style={styles.headerSubtitle}>Premium Railway Tracking</Text>
        </View>
        <Tabs />
      </LinearGradient>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {activeTab === 'Spot' && (
          <View style={styles.tabSection}>
            <View style={[styles.card, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#d1d5db' }]}>
              <View style={styles.inputWrapper}>
                <MapPin color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="From Station" 
                  placeholderTextColor={theme.textSecondary}
                  value={fromStation}
                  onChangeText={setFromStation}
                />
              </View>
              
              <View style={styles.swapWrapper}>
                <View style={[styles.swapLine, { backgroundColor: theme.border }]} />
                <TouchableOpacity onPress={swapStations} style={[styles.swapButton, { backgroundColor: theme.background, borderColor: theme.border }]}>
                  <ArrowDownUp color="#FF6B35" size={18} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputWrapper}>
                <MapPin color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="To Station" 
                  placeholderTextColor={theme.textSecondary}
                  value={toStation}
                  onChangeText={setToStation}
                />
              </View>

              <TouchableOpacity style={styles.primaryButton} onPress={handleSearchTrains}>
                <LinearGradient colors={['#FF6B35', '#F7931E']} style={styles.buttonGradient}>
                  <Text style={styles.buttonText}>Find Trains</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <Text style={[styles.sectionTitle, { color: theme.text }]}>Spot Train</Text>
            <View style={[styles.card, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#d1d5db' }]}>
              <View style={styles.inputWrapper}>
                <Train color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="Train No. / Train Name" 
                  placeholderTextColor={theme.textSecondary}
                  value={spotTrain}
                  onChangeText={setSpotTrain}
                />
              </View>
              <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('LiveStatus', { train: spotTrain })}>
                 <Text style={styles.secondaryButtonText}>Spot Train</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeTab === 'PNR' && (
          <View style={styles.tabSection}>
            <View style={[styles.card, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#d1d5db' }]}>
               <View style={styles.inputWrapper}>
                <Ticket color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="Enter 10-digit PNR" 
                  placeholderTextColor={theme.textSecondary}
                  keyboardType="numeric"
                  value={pnrNumber}
                  onChangeText={setPnrNumber}
                  maxLength={10}
                />
              </View>
              <TouchableOpacity style={styles.primaryButton}>
                <LinearGradient colors={['#FF6B35', '#F7931E']} style={styles.buttonGradient}>
                  <Text style={styles.buttonText}>Check PNR Status</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeTab === 'Route' && (
          <View style={styles.tabSection}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Station Route</Text>
            <View style={[styles.card, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#d1d5db' }]}>
              <View style={styles.inputWrapper}>
                <MapPin color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="From Station (e.g., NDLS)" 
                  placeholderTextColor={theme.textSecondary}
                  value={fromStation}
                  onChangeText={setFromStation}
                />
              </View>
              
              <View style={styles.swapWrapper}>
                <View style={[styles.swapLine, { backgroundColor: theme.border }]} />
                <TouchableOpacity onPress={swapStations} style={[styles.swapButton, { backgroundColor: theme.background, borderColor: theme.border }]}>
                  <ArrowDownUp color="#FF6B35" size={18} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputWrapper}>
                <MapPin color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="To Station (e.g., BCT)" 
                  placeholderTextColor={theme.textSecondary}
                  value={toStation}
                  onChangeText={setToStation}
                />
              </View>

              <TouchableOpacity 
                style={styles.primaryButton} 
                onPress={() => {
                  if (fromStation && toStation) {
                    navigation.navigate('StationBetween', { from: fromStation, to: toStation });
                  }
                }}
              >
                <LinearGradient colors={['#FF6B35', '#F7931E']} style={styles.buttonGradient}>
                  <Text style={styles.buttonText}>View Stations Route</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <Text style={[styles.sectionTitle, { color: theme.text }]}>Train Schedule</Text>
            <View style={[styles.card, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#d1d5db' }]}>
              <View style={styles.inputWrapper}>
                <Train color={theme.textSecondary} size={20} style={styles.inputIcon} />
                <TextInput 
                  style={[styles.input, { color: theme.text }]} 
                  placeholder="Train No. (e.g., 12952)" 
                  placeholderTextColor={theme.textSecondary}
                  value={spotTrain}
                  onChangeText={setSpotTrain}
                />
              </View>
              <TouchableOpacity 
                style={styles.secondaryButton} 
                onPress={() => {
                  if (spotTrain) {
                    navigation.navigate('TrainSchedule', { train: spotTrain });
                  }
                }}
              >
                 <Text style={styles.secondaryButtonText}>View Train Schedule</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30, // reduce padding on web/android slightly
    paddingHorizontal: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    marginBottom: 20,
    marginTop: Platform.OS === 'android' ? 20 : 10,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    fontWeight: '500',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#FF6B35',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  tabSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 15,
    marginBottom: 10,
    marginLeft: 4,
  },
  card: {
    borderRadius: 20,
    padding: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 4,
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    padding: 0,
    outlineStyle: 'none' // For web
  },
  swapWrapper: {
    position: 'relative',
    height: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginVertical: 10,
    paddingRight: 20,
  },
  swapLine: {
    position: 'absolute',
    left: 20,
    top: -20,
    bottom: -20,
    width: 1,
    zIndex: -1,
  },
  swapButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    zIndex: 2,
    backgroundColor: '#FFF'
  },
  primaryButton: {
    marginTop: 15,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    marginTop: 15,
    backgroundColor: '#FFF0EB',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  secondaryButtonText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
