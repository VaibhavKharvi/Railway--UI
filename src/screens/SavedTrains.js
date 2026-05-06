import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { Bookmark, Search } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import TrainCard from '../components/TrainCard';
import { useUser } from '../context/UserContext';
import { getTheme } from '../utils/theme';

const { width } = Dimensions.get('window');

const SavedTrains = ({ navigation }) => {
  const userContext = useUser();
  const { isDarkMode, savedTrains } = userContext || {};
  
  if (!userContext) {
    return <View style={{ flex: 1, backgroundColor: '#F8FAFC' }} />;
  }

  const theme = getTheme(isDarkMode);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconContainer, { backgroundColor: theme.card }]}>
        <LinearGradient
            colors={['#DBEAFE', '#EFF6FF']}
            style={styles.emptyGradient}
        >
            <Bookmark size={48} color="#3B82F6" />
        </LinearGradient>
      </View>
      <Text style={[styles.emptyTitle, { color: theme.text }]}>Your Track List is Empty</Text>
      <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
        Save your frequent trains to track their live status with a single tap.
      </Text>
      <TouchableOpacity 
        style={styles.browseButtonContainer}
        onPress={() => navigation.navigate('Home')}
      >
        <LinearGradient
            colors={['#3B82F6', '#1D4ED8']}
            style={styles.browseButton}
        >
            <Search size={20} color="#FFF" />
            <Text style={styles.browseButtonText}>Explore Trains</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={isDarkMode ? ['#1e293b', '#0f172a'] : ['#FF6B35', '#F7931E']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
            <Text style={styles.title}>Saved Trains</Text>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{savedTrains.length} TRACKING</Text>
            </View>
        </View>
      </LinearGradient>

      {savedTrains.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          style={{ flex: 1 }}
          data={savedTrains}
          keyExtractor={(item) => item.train_number}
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
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 25,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    paddingHorizontal: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: -0.5,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFF',
  },
  listContent: {
    paddingBottom: 40,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    padding: 15,
    marginBottom: 30,
    shadowColor: '#3B82F6',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  emptyGradient: {
    flex: 1,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 35,
    paddingHorizontal: 10,
  },
  browseButtonContainer: {
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    borderRadius: 20,
  },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 18,
    borderRadius: 20,
  },
  browseButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default SavedTrains;
