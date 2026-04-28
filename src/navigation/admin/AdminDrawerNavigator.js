// src/navigation/AdminRoute/AdminDrawerNavigator.js
import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity, StyleSheet, Image, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from '@react-native-vector-icons/material-icons';
import AdminBottomTabs from './AdminBottomTabs';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const insets = useSafeAreaInsets();
  
  const handleLogout = () => {
    // Handle logout logic
    props.navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.drawerWrapper} edges={['top']}>
      {/* Drawer Header */}
      <View style={styles.drawerHeader}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>GoStore</Text>
          <Text style={styles.logoSubtext}>Admin Portal</Text>
        </View>
      </View>

      <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
        <View style={styles.menuSection}>
          {props.state.routes.map((route, index) => {
            const { drawerIcon, drawerLabel } = props.descriptors[route.key].options;
            const isFocused = props.state.index === index;
            
            return (
              <TouchableOpacity
                key={route.key}
                onPress={() => props.navigation.navigate(route.name)}
                style={[styles.menuItem, isFocused && styles.menuItemActive]}
              >
                <View style={styles.iconLeft}>
                  {drawerIcon && drawerIcon({ focused: isFocused, size: 24 })}
                </View>
                <Text style={[styles.menuLabel, isFocused && styles.menuLabelActive]}>
                  {drawerLabel || route.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </DrawerContentScrollView>

      {/* Logout Section */}
      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
          <Icon name="logout" size={22} color={Colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const AdminDrawerNavigator = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: '85%',
          backgroundColor: Colors.white,
        },
      }}
    >
      <Drawer.Screen
        name="Main"
        component={AdminBottomTabs}
        options={{
          drawerIcon: ({ focused }) => (
            <Icon name="dashboard" size={24} color={focused ? Colors.primaryContainer : Colors.secondary} />
          ),
          drawerLabel: 'Dashboard',
        }}
      />
      <Drawer.Screen
        name="UsersManagement"
        component={AdminBottomTabs}
        options={{
          drawerIcon: ({ focused }) => (
            <Icon name="group" size={24} color={focused ? Colors.primaryContainer : Colors.secondary} />
          ),
          drawerLabel: 'Users',
        }}
        listeners={({ navigation }) => ({
          drawerItemPress: (e) => {
            e.preventDefault();
            navigation.navigate('Main', { screen: 'Users' });
          },
        })}
      />
      <Drawer.Screen
        name="InventoryManagement"
        component={AdminBottomTabs}
        options={{
          drawerIcon: ({ focused }) => (
            <Icon name="inventory-2" size={24} color={focused ? Colors.primaryContainer : Colors.secondary} />
          ),
          drawerLabel: 'Inventory',
        }}
        listeners={({ navigation }) => ({
          drawerItemPress: (e) => {
            e.preventDefault();
            navigation.navigate('Main', { screen: 'Inventory' });
          },
        })}
      />
      <Drawer.Screen
        name="DispatchManagement"
        component={AdminBottomTabs}
        options={{
          drawerIcon: ({ focused }) => (
            <Icon name="local-shipping" size={24} color={focused ? Colors.primaryContainer : Colors.secondary} />
          ),
          drawerLabel: 'Dispatch',
        }}
        listeners={({ navigation }) => ({
          drawerItemPress: (e) => {
            e.preventDefault();
            navigation.navigate('Main', { screen: 'Dispatch' });
          },
        })}
      />
      <Drawer.Screen
        name="PaymentsManagement"
        component={AdminBottomTabs}
        options={{
          drawerIcon: ({ focused }) => (
            <Icon name="payments" size={24} color={focused ? Colors.primaryContainer : Colors.secondary} />
          ),
          drawerLabel: 'Payments',
        }}
        listeners={({ navigation }) => ({
          drawerItemPress: (e) => {
            e.preventDefault();
            navigation.navigate('Main', { screen: 'Payments' });
          },
        })}
      />
      <Drawer.Screen
        name="ProfileSettings"
        component={AdminBottomTabs}
        options={{
          drawerIcon: ({ focused }) => (
            <Icon name="person" size={24} color={focused ? Colors.primaryContainer : Colors.secondary} />
          ),
          drawerLabel: 'Profile',
        }}
        listeners={({ navigation }) => ({
          drawerItemPress: (e) => {
            e.preventDefault();
            navigation.navigate('Main', { screen: 'Profile' });
          },
        })}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerWrapper: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  drawerContainer: {
    flexGrow: 1,
    paddingTop: 0,
  },
  drawerHeader: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    backgroundColor: '#1A1A1A',
    marginBottom: Spacing.md,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    ...Typography.h2,
    color: Colors.white,
  },
  logoSubtext: {
    ...Typography.bodySm,
    color: Colors.primaryContainer,
    marginTop: Spacing.xs,
  },
  menuSection: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: 12,
    marginBottom: Spacing.xs,
  },
  menuItemActive: {
    backgroundColor: `${Colors.primaryContainer}15`,
  },
  iconLeft: {
    width: 32,
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuLabel: {
    ...Typography.bodyMd,
    flex: 1,
    color: Colors.onSurface,
  },
  menuLabelActive: {
    color: Colors.primaryContainer,
    fontWeight: '600',
  },
  logoutSection: {
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    marginBottom: Platform.OS === 'ios' ? 20 : 10,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  logoutText: {
    ...Typography.bodyMd,
    color: Colors.error,
    marginLeft: Spacing.md,
    fontWeight: '500',
  },
});

export default AdminDrawerNavigator;