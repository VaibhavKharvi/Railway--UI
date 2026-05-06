import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, ArrowRight, Star, Train } from 'lucide-react-native';
import { useUser } from '../context/UserContext';

const TrainCard = ({ train, onPress }) => {
  const { isDarkMode, toggleSaveTrain, savedTrains } = useUser();
  const isSaved = savedTrains.some(t => t.train_number === train.train_number);

  const theme = isDarkMode ? darkTheme : lightTheme;

  // Mock days running array for visual representation
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  return (
    <TouchableOpacity 
      style={[styles.cardContainer, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#cbd5e1' }]} 
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.header}>
        <View style={styles.trainInfo}>
          <Text style={[styles.trainNumber, { color: '#3b82f6' }]}>{train.train_number}</Text>
          <Text style={[styles.trainName, { color: theme.text }]} numberOfLines={1}> {train.train_name}</Text>
        </View>
        <TouchableOpacity onPress={() => toggleSaveTrain(train)} style={styles.favButton}>
          <Star 
            size={22} 
            color={isSaved ? '#f59e0b' : theme.textSecondary + '60'} 
            fill={isSaved ? '#f59e0b' : 'transparent'} 
          />
        </TouchableOpacity>
      </View>

      <View style={styles.timeContainer}>
        <View style={styles.timeBlock}>
          <Text style={[styles.timeValue, { color: theme.text }]}>{train.from_sta}</Text>
          <Text style={[styles.stationText, { color: theme.textSecondary }]}>{train.source || 'SRC'}</Text>
        </View>
        <View style={styles.durationBlock}>
          <Text style={[styles.durationText, { color: theme.textSecondary }]}>{train.duration}</Text>
          <View style={styles.durationLineBox}>
            <View style={[styles.dot, { backgroundColor: '#FF6B35' }]} />
            <View style={[styles.line, { backgroundColor: theme.textSecondary + '40' }]} />
            <View style={[styles.dot, { backgroundColor: '#10b981' }]} />
          </View>
        </View>
        <View style={[styles.timeBlock, { alignItems: 'flex-end' }]}>
          <Text style={[styles.timeValue, { color: theme.text }]}>{train.to_sta}</Text>
          <Text style={[styles.stationText, { color: theme.textSecondary }]}>{train.destination || 'DST'}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.daysContainer}>
          <Text style={{ fontSize: 11, color: theme.textSecondary, marginRight: 6, fontWeight: '600' }}>Runs On:</Text>
          {days.map((day, idx) => (
            <Text key={idx} style={[styles.dayText, { color: idx % 2 === 0 ? '#10b981' : theme.textSecondary + '60' }]}>{day}</Text>
          ))}
        </View>
        <TouchableOpacity style={styles.trackButton} onPress={onPress}>
           <Text style={styles.trackButtonText}>Live Status</Text>
           <ArrowRight size={14} color="#FF6B35" style={{marginLeft: 4}} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const lightTheme = {
  card: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
};

const darkTheme = {
  card: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
};

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  trainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  trainNumber: {
    fontSize: 16,
    fontWeight: '800',
    backgroundColor: 'rgba(255, 107, 53, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  trainName: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
    flex: 1,
  },
  favButton: {
    padding: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeBlock: {
    flex: 1,
  },
  timeValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  stationText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  durationBlock: {
    flex: 1.5,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  durationText: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  durationLineBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  line: {
    flex: 1,
    height: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(148, 163, 184, 0.2)',
    paddingTop: 12,
  },
  daysContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '800',
    marginRight: 4,
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  trackButtonText: {
    color: '#3b82f6',
    fontWeight: '700',
    fontSize: 12,
  },
});

export default TrainCard;
