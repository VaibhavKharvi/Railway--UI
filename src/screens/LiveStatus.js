import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { ChevronLeft, MapPin, Share2, Info, AlertTriangle, Map as MapIcon, RotateCcw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const MapView = View; // Placeholder for Web
const Marker = View; // Placeholder for Web

import { getLiveTrainStatus } from '../api/rapidApi';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const LiveStatus = ({ route, navigation }) => {
  const { train } = route.params || {};
  const userContext = useUser();
  const { isDarkMode } = userContext || {};
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  if (!userContext || !train) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 16, color: '#64748B' }}>No train data available</Text>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={{ marginTop: 20, padding: 15, backgroundColor: '#FF6B35', borderRadius: 12 }}
        >
          <Text style={{ color: '#FFF', fontWeight: '700' }}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const theme = getTheme(isDarkMode);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    setLoading(true);
    const data = await getLiveTrainStatus(train.train_number);
    setStatus(data.data);
    setLoading(false);
  };

  const StationPoint = ({ station, isLast, isCompleted, isCurrent }) => (
    <View style={styles.stationRow}>
      <View style={styles.timeline}>
        <View style={[styles.timelineDot, { 
            backgroundColor: isCurrent ? '#3b82f6' : (isCompleted ? '#10b981' : theme.textSecondary + '40'),
            transform: [{ scale: isCurrent ? 1.4 : 1 }]
        }]} />
        {!isLast && <View style={[styles.timelineLine, { backgroundColor: isCompleted ? '#10b981' : theme.textSecondary + '20' }]} />}
      </View>
      <View style={[styles.stationInfo, isCurrent && { backgroundColor: 'rgba(59, 130, 246, 0.05)', borderRadius: 16, padding: 12, marginLeft: 5 }]}>
        <View style={styles.stationMain}>
          <Text style={[styles.stationName, { color: theme.text, fontWeight: isCurrent ? '800' : '600' }]}>{station.station_name}</Text>
          <Text style={[styles.stationTime, { color: theme.textSecondary }]}>ETA: {station.eta}</Text>
        </View>
        <View style={[styles.badgeContainer, { backgroundColor: isCurrent ? 'rgba(59, 130, 246, 0.1)' : (isCompleted ? 'rgba(16, 185, 129, 0.1)' : theme.card) }]}>
            <Text style={[styles.badgeText, { color: isCurrent ? '#3b82f6' : (isCompleted ? '#10b981' : theme.textSecondary) }]}>
                {isCurrent ? 'Current' : (isCompleted ? 'Arrived' : 'On Time')}
            </Text>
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
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>{train.train_name}</Text>
            <Text style={styles.headerSubtitle}>#{train.train_number} • LIVE</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Share2 color="#FFF" size={20} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView 
        style={{ flex: 1 }} 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.mapContainerOuter}>
            <View style={[styles.mapContainer, { backgroundColor: theme.card }]}>
            {Platform.OS === 'web' ? (
                React.createElement('iframe', {
                    src: `https://www.openstreetmap.org/export/embed.html?bbox=${(status?.location?.longitude || 77.4126)-0.2}%2C${(status?.location?.latitude || 23.2599)-0.2}%2C${(status?.location?.longitude || 77.4126)+0.2}%2C${(status?.location?.latitude || 23.2599)+0.2}&layer=mapnik&marker=${status?.location?.latitude || 23.2599}%2C${status?.location?.longitude || 77.4126}`,
                    style: { border: 0, width: '100%', height: '100%', borderRadius: 24 },
                    title: "Live Train Location"
                })
            ) : (
                <MapView
                  style={styles.map}
                  initialRegion={{
                      latitude: 23.2599,
                      longitude: 77.4126,
                      latitudeDelta: 5.0,
                      longitudeDelta: 5.0,
                  }}
                >
                  <Marker coordinate={{ latitude: 23.2599, longitude: 77.4126 }} title="Train Location">
                      <View style={styles.trainMarker}>
                          <MapPin color="#FFF" size={20} fill="#3b82f6" />
                      </View>
                  </Marker>
                </MapView>
            )}
            <TouchableOpacity style={styles.mapAction} onPress={fetchStatus}>
                <RotateCcw size={18} color="#FFF" />
            </TouchableOpacity>
            </View>
        </View>

        <View style={styles.statusSection}>
            <LinearGradient
                colors={['#FF6B35', '#F7931E']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.statusCard}
            >
                <View style={styles.statusTop}>
                    <View style={styles.statusBadge}>
                        <View style={styles.pulsingDot} />
                        <Text style={styles.statusBadgeText}>{loading ? 'Fetching...' : 'Running'}</Text>
                    </View>
                    <Text style={styles.delayText}>{status?.delay || 'On Time'}</Text>
                </View>
                
                <Text style={styles.currentStation}>{status?.current_station || 'Loading data...'}</Text>
                <View style={styles.nextStationBox}>
                    <MapPin size={14} color="rgba(255,255,255,0.7)" />
                    <Text style={styles.nextStationText}>Next: {status?.upcoming_stations?.[0]?.station_name || '--'} • ETA {status?.upcoming_stations?.[0]?.eta || '--'}</Text>
                </View>
            </LinearGradient>
        </View>

        <View style={styles.journeySection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Journey Timeline</Text>
          {status?.upcoming_stations && status.upcoming_stations.map((station, index) => (
            <StationPoint 
              key={index} 
              station={station} 
              isLast={index === status.upcoming_stations.length - 1}
              isCurrent={index === 0}
              isCompleted={index < 0}
            />
          ))}
        </View>
      </ScrollView>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
    color: 'rgba(255,255,255,0.8)',
  },
  scrollContent: {
    paddingBottom: 100,
    paddingTop: 10,
  },
  mapContainerOuter: {
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  mapContainer: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  mapAction: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: '#3b82f6',
    padding: 10,
    borderRadius: 12,
    elevation: 3,
  },
  statusSection: {
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  statusCard: {
    padding: 18,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  statusTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginRight: 8,
  },
  statusBadgeText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 11,
  },
  delayText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 12,
    backgroundColor: 'rgba(0,0,0,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  currentStation: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: -0.5,
  },
  nextStationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  nextStationText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
    marginLeft: 6,
  },
  journeySection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 10,
    marginBottom: 20,
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 15,
  },
  stationRow: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  timeline: {
    width: 24,
    alignItems: 'center',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 6,
    zIndex: 1,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    marginTop: 4,
    marginBottom: 4,
  },
  stationInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 12,
    paddingBottom: 15,
  },
  stationMain: {
    flex: 1,
  },
  stationName: {
    fontSize: 15,
  },
  stationTime: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  badgeContainer: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
});

export default LiveStatus;
