import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('English');
  const [savedTrains, setSavedTrains] = useState([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app start
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const login = async (mobileNumber) => {
    try {
      const userData = {
        mobileNumber,
        loginTime: new Date().toISOString(),
        name: `User ${mobileNumber.slice(-4)}`,
      };
      setUser(userData);
      setIsAuthenticated(true);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      setUser(null);
      setIsAuthenticated(false);
      await AsyncStorage.removeItem('userData');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Toggle Dark Mode
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // Save/Unsave Train
  const toggleSaveTrain = (train) => {
    setSavedTrains(prev => {
      const isSaved = prev.find(t => t.train_number === train.train_number);
      if (isSaved) {
        return prev.filter(t => t.train_number !== train.train_number);
      } else {
        return [...prev, train];
      }
    });
  };

  return (
    <UserContext.Provider value={{
      user, setUser,
      isAuthenticated,
      loading,
      login,
      logout,
      isDarkMode, toggleDarkMode,
      language, setLanguage,
      savedTrains, toggleSaveTrain,
      notificationsEnabled, setNotificationsEnabled
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
