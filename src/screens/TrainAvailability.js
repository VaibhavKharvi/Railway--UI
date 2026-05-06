import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, ActivityIndicator, Dimensions, Platform } from 'react-native';
import { ChevronLeft, ArrowDownUp, RefreshCcw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import TrainCard from '../components/TrainCard';
import { searchTrainsBetweenStations } from '../api/rapidApi';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const { width } = Dimensions.get('window');

const TrainAvailability = ({ route, navigation }) => {
  const query = route?.params?.query || '';
  const userContext = useUser();
  const { isDarkMode } = userContext || {};
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Earliest');

  if (!userContext) {
    return <View style={{ flex: 1, backgroundColor: '#F8FAFC' }} />;
  }

  const theme = getTheme(isDarkMode);

  useEffect(() => {
    fetchTrains();
  }, [query]);

  const fetchTrains = async () => {
    setLoading(true);
    const data = await searchTrainsBetweenStations(query);
    setTrains(data);
    setLoading(false);
  };

  const getFilteredTrains = () => {
    let sorted = [...trains];
    if (activeFilter === 'Earliest') {
      sorted.sort((a, b) => a.from_sta.localeCompare(b.from_sta));
    } else if (activeFilter === 'Quickest') {
      const getMins = (str) => { 
        const match = str.match(/(\d+)h\s*(\d+)m/); 
        return match ? parseInt(match[1])*60 + parseInt(match[2]) : 999; 
      };
      sorted.sort((a, b) => getMins(a.duration) - getMins(b.duration));
    }
    return sorted;
  };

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
          <View style={styles.headerTitleContainer}>
            <View style={styles.routeRow}>
                <Text style={styles.headerTitle}>
                    {trains.length > 0 ? trains[0].source : 'Departure'}
                </Text>
                <ArrowDownUp size={16} color="rgba(255,255,255,0.7)" style={{ marginHorizontal: 12, transform: [{rotate: '90deg'}] }} />
                <Text style={styles.headerTitle}>
                    {trains.length > 0 ? trains[0].destination : 'Arrival'}
                </Text>
            </View>
            <Text style={styles.headerSubtitle}>{trains.length} Trains available</Text>
          </View>
          <TouchableOpacity style={styles.iconButton} onPress={fetchTrains}>
            <RefreshCcw color="#FFF" size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.filterBar}>
          {['Earliest', 'Quickest'].map((filter, index) => (
            <TouchableOpacity 
              key={index} 
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterChip, 
                { backgroundColor: activeFilter === filter ? '#FFF' : 'rgba(255,255,255,0.1)' }
              ]}
            >
              <Text style={[styles.filterChipText, { color: activeFilter === filter ? '#FF6B35' : '#FFF' }]}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#FF6B35" />
          <Text style={[styles.loaderText, { color: theme.textSecondary }]}>Loading schedules...</Text>
        </View>
      ) : trains.length === 0 ? (
        <View style={styles.loader}>
          <Text style={[styles.loaderText, { color: theme.textSecondary }]}>No trains found</Text>
        </View>
      ) : (
        <FlatList
          style={{ flex: 1 }}
          data={getFilteredTrains()}
          keyExtractor={(item, index) => item.train_number + index}
          renderItem={({ item }) => (
            <TrainCard 
              train={item} 
              onPress={() => navigation.navigate('LiveStatus', { train: item })} 
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    elevation: 3,
  },
  header: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  listContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 15,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default TrainAvailability;
