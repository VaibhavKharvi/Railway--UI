import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, Switch, TouchableOpacity, Platform } from 'react-native';
import { Bell, Info, ShieldCheck, ChevronRight, AlertCircle, Clock } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const Notifications = () => {
  const userContext = useUser();
  const { isDarkMode, notificationsEnabled, setNotificationsEnabled } = userContext || {};
  
  if (!userContext) {
    return <View style={{ flex: 1, backgroundColor: '#F8FAFC' }} />;
  }

  const theme = getTheme(isDarkMode);

  const demoNotifications = [
    { id: '1', title: '12952 • Delayed', message: 'Your train is delayed by 15 minutes. New ETA at NDLS: 08:50 AM.', time: '2 mins ago', type: 'delay' },
    { id: '2', title: 'Platform Change', message: 'Train 12268 will now arrive at Platform 5 instead of Platform 2.', time: '1 hour ago', type: 'info' },
    { id: '3', title: 'Upcoming Junction', message: 'You are approaching Kota Jn in approximately 10 minutes.', time: '2 hours ago', type: 'arrival' },
  ];

  const NotificationItem = ({ item }) => (
    <TouchableOpacity style={[styles.notificationItem, { backgroundColor: theme.card }]} activeOpacity={0.7}>
      <View style={[styles.typeIcon, { backgroundColor: item.type === 'delay' ? '#FEE2E2' : '#EFF6FF' }]}>
        <Bell size={22} color={item.type === 'delay' ? '#EF4444' : '#3B82F6'} />
      </View>
      <View style={styles.notificationContent}>
        <View style={styles.notificationItemHeader}>
          <Text style={[styles.notificationTitle, { color: theme.text }]}>{item.title}</Text>
          <View style={styles.timeContainer}>
            <Clock size={10} color={theme.textSecondary} />
            <Text style={[styles.notificationTime, { color: theme.textSecondary }]}>{item.time}</Text>
          </View>
        </View>
        <Text style={[styles.notificationMessage, { color: theme.textSecondary }]}>{item.message}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Notifications</Text>
        <LinearGradient
            colors={['#FF6B3515', '#FF6B3505']}
            style={styles.toggleRow}
        >
          <View style={styles.toggleInfo}>
            <Text style={[styles.toggleLabel, { color: theme.text }]}>Push Alerts</Text>
            <Text style={[styles.toggleSubtitle, { color: theme.textSecondary }]}>Get real-time trip status</Text>
          </View>
          <Switch 
            value={notificationsEnabled} 
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#767577', true: '#FF6B35' }}
            thumbColor={notificationsEnabled ? '#FFF' : '#f4f3f4'}
          />
        </LinearGradient>
      </View>

      <FlatList
        style={{ flex: 1, height: '100%' }}
        data={demoNotifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <NotificationItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
      />
    </SafeAreaView>
  );
};

const lightTheme = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
};

const darkTheme = {
  background: '#0F172A',
  card: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
};

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  header: {
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
    marginBottom: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#FF6B3510',
  },
  toggleInfo: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '800',
  },
  toggleSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  listContent: {
    padding: 25,
    paddingBottom: 100,
  },
  notificationItem: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  typeIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  notificationContent: {
    flex: 1,
  },
  notificationItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
    marginRight: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationTime: {
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  notificationMessage: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '500',
  },
});

export default Notifications;
