import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, TextInput, ActivityIndicator, Platform } from 'react-native';
import { ChevronLeft, Train, Search, Clock, Navigation } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getTrainSchedule } from '../api/rapidApi';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const TrainSchedule = ({ route, navigation }) => {
  const userContext = useUser();
  const { isDarkMode } = userContext || {};
  const [trainInput, setTrainInput] = useState(route?.params?.train || '');
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const theme = getTheme(isDarkMode);

  const handleSearch = async () => {
    if (!trainInput) {
      alert('Please enter a train number or name');
      return;
    }
    setLoading(true);
    setSearched(true);
    const result = await getTrainSchedule(trainInput);
    if (result.success) {
      setSchedule(result.data);
    } else {
      alert(result.message || 'Train not found');
      setSchedule(null);
    }
    setLoading(false);
  };

  const ScheduleItem = ({ item, index }) => (
    <View style={[styles.stationRow, { backgroundColor: theme.card }]}>
      <View style={styles.timeline}>
        <View style={[styles.dot, { backgroundColor: index === 0 ? '#FF6B35' : (index === schedule.schedule.length - 1 ? '#10b981' : '#94A3B8') }]} />
        {index < schedule.schedule.length - 1 && <View style={[styles.line, { backgroundColor: theme.border }]} />}
      </View>
      <View style={styles.stationInfo}>
        <View style={styles.stationHeader}>
          <Text style={[styles.stationName, { color: theme.text }]}>{item.station_name}</Text>
          <View style={styles.platformBadge}>
            <Text style={styles.platformText}>PF {item.platform}</Text>
          </View>
        </View>
        <View style={styles.timeRow}>
          <View style={styles.timeBlock}>
            <Text style={[styles.timeLabel, { color: theme.textSecondary }]}>ARRIVAL</Text>
            <Text style={[styles.timeValue, { color: theme.text }]}>{item.arrival}</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={[styles.timeLabel, { color: theme.textSecondary }]}>DEPARTURE</Text>
            <Text style={[styles.timeValue, { color: theme.text }]}>{item.departure}</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={[styles.timeLabel, { color: theme.textSecondary }]}>HALT</Text>
            <Text style={[styles.haltValue, { color: '#FF6B35' }]}>{item.halt}</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={[styles.timeLabel, { color: theme.textSecondary }]}>DIST</Text>
            <Text style={[styles.timeValue, { color: theme.text }]}>{item.distance} km</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={isDarkMode ? ['#1e293b', '#0f172a'] : ['#FF6B35', '#F7931E']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <ChevronLeft color="#FFF" size={26} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Train Schedule</Text>
          <View style={styles.iconButton} />
        </View>

        <View style={styles.searchBox}>
          <View style={styles.inputWrapper}>
            <Train color="#FF6B35" size={18} />
            <TextInput
              style={[styles.input, { color: theme.text }]}
              placeholder="Train No. or Name"
              placeholderTextColor="#94A3B8"
              value={trainInput}
              onChangeText={setTrainInput}
            />
          </View>
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <LinearGradient colors={['#FF6B35', '#F7931E']} style={styles.searchGradient}>
              <Search size={18} color="#FFF" />
              <Text style={styles.searchButtonText}>Search</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#FF6B35" />
          <Text style={[styles.loaderText, { color: theme.textSecondary }]}>Loading schedule...</Text>
        </View>
      ) : searched && schedule ? (
        <View style={styles.content}>
          <View style={[styles.trainInfoCard, { backgroundColor: theme.card }]}>
            <View style={styles.infoRow}>
              <View style={styles.infoBlock}>
                <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Train</Text>
                <Text style={[styles.infoValue, { color: theme.text }]}>{schedule.train_number}</Text>
              </View>
              <View style={styles.infoBlock}>
                <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Name</Text>
                <Text style={[styles.infoValue, { color: theme.text }]} numberOfLines={1}>{schedule.train_name}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoBlock}>
                <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Duration</Text>
                <View style={styles.durationRow}>
                  <Clock size={14} color="#FF6B35" />
                  <Text style={[styles.infoValue, { color: '#FF6B35' }]}>{schedule.duration}</Text>
                </View>
              </View>
              <View style={styles.infoBlock}>
                <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Distance</Text>
                <Text style={[styles.infoValue, { color: theme.text }]}>{schedule.schedule[schedule.schedule.length - 1]?.distance || 0} km</Text>
              </View>
            </View>
          </View>

          <FlatList
            data={schedule.schedule}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => <ScheduleItem item={item} index={index} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : searched ? (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>Train not found</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  header: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  iconButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#FFF' },
  searchBox: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 15,
    elevation: 3,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, fontWeight: '500' },
  searchButton: {
    marginTop: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  searchGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  searchButtonText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  content: { flex: 1 },
  trainInfoCard: {
    margin: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  infoBlock: { flex: 1 },
  infoLabel: { fontSize: 11, fontWeight: '600', marginBottom: 4, textTransform: 'uppercase' },
  infoValue: { fontSize: 15, fontWeight: '700' },
  durationRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  listContent: { padding: 16, paddingTop: 0, paddingBottom: 40 },
  stationRow: {
    flexDirection: 'row',
    marginBottom: 12,
    borderRadius: 16,
    padding: 15,
    elevation: 2,
  },
  timeline: { alignItems: 'center', marginRight: 12 },
  dot: { width: 12, height: 12, borderRadius: 6 },
  line: { width: 2, flex: 1, marginVertical: 4 },
  stationInfo: { flex: 1 },
  stationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  stationName: { fontSize: 16, fontWeight: '700', flex: 1 },
  platformBadge: { backgroundColor: '#FFF0EB', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  platformText: { fontSize: 10, fontWeight: '700', color: '#FF6B35' },
  timeRow: { flexDirection: 'row', gap: 12 },
  timeBlock: { flex: 1 },
  timeLabel: { fontSize: 10, fontWeight: '600', marginBottom: 2 },
  timeValue: { fontSize: 13, fontWeight: '700' },
  haltValue: { fontSize: 13, fontWeight: '800' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loaderText: { marginTop: 10, fontSize: 14, fontWeight: '600' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, fontWeight: '600' },
});

export default TrainSchedule;
