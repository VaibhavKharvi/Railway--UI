import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Bookmark, Bell, Settings as SettingsIcon, Route } from 'lucide-react-native';

// Screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPVerificationScreen from '../screens/OTPVerificationScreen';
import HomeScreen from '../screens/HomeScreen';
import TrainAvailability from '../screens/TrainAvailability';
import LiveStatus from '../screens/LiveStatus';
import SavedTrains from '../screens/SavedTrains';
import Notifications from '../screens/Notifications';
import Settings from '../screens/Settings';
import StationBetween from '../screens/StationBetween';
import TrainSchedule from '../screens/TrainSchedule';

import { useUser } from '../context/UserContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const { isDarkMode } = useUser();
  const theme = isDarkMode ? { background: '#0F172A', text: '#F8FAFC' } : { background: '#FFFFFF', text: '#1E293B' };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopWidth: 0,
          elevation: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 15,
          height: 95,
          paddingBottom: 35,
          paddingTop: 15,
        },
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginTop: 4,
        },
        tabBarIcon: ({ color, size }) => {
          let iconSize = 24;
          if (route.name === 'Home') return <Home color={color} size={iconSize} />;
          if (route.name === 'Saved') return <Bookmark color={color} size={iconSize} />;
          if (route.name === 'Notifications') return <Bell color={color} size={iconSize} />;
          if (route.name === 'Settings') return <SettingsIcon color={color} size={iconSize} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Saved" component={SavedTrains} />
      <Tab.Screen name="Notifications" component={Notifications} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="TrainAvailability" component={TrainAvailability} />
      <Stack.Screen name="LiveStatus" component={LiveStatus} />
      <Stack.Screen name="StationBetween" component={StationBetween} />
      <Stack.Screen name="TrainSchedule" component={TrainSchedule} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
