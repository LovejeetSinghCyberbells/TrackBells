// src/navigation/RootNavigator.js
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import AuthNavigator from './AuthNavigator';
import AdminBottomTabs from './admin/AdminBottomTabs';
import UserBottomTabs from './UserBottomTabs';
import { Colors } from '../styles/colors';

const RootNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Set to true for testing
  const [userRole, setUserRole] = useState('admin'); // Change to 'user' for user view

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primaryContainer} />
      </View>
    );
  }

  if (isLoggedIn && userRole === 'admin') {
    return <AdminBottomTabs />;
  } else if (isLoggedIn && userRole === 'user') {
    return <UserBottomTabs />;
  }

  return <AuthNavigator />;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});

export default RootNavigator;