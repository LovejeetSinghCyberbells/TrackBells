// src/navigation/AdminRoute/AdminBottomTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import Icon from '@react-native-vector-icons/material-icons';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Admin Screens
import AdminDashboard from '../../screens/admin/AdminHomeScreen';
import UsersScreen from '../../screens/admin/ManageUsersScreen';
import AddNewUser from '../../screens/admin/AddNewUsersScreen';
import InventoryScreen from '../../screens/common/InventoryScreen';
import DispatchRecords from '../../screens/common/DispatchRecordScreen';
import PaymentsScreen from '../../screens/common/PaymentsScreen';
import ProfileScreen from '../../screens/common/ProfileScreen';
import AddNewItemScreen from '../../screens/common/AddNewItemScreen';
import ItemDetailsScreen from '../../screens/common/ItemDetailsScreen';
import DispatchItem from '../../screens/common/DispatchItem';
import AddPaymentScreen from '../../screens/common/AddPaymentScreen';
import AllRecordsScreen from '../../screens/common/AllRecordsScreen';
import NotificationsScreen from '../../screens/common/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export const AdminNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='AdminHome'>
      <Stack.Screen name='AdminHome' component={AdminDashboard} />
      <Stack.Screen name='NotificationsScreen' component={NotificationsScreen} />
      <Stack.Screen name='ProfileScreen' component={ProfileScreen} />
    </Stack.Navigator>
  )
}

export const UsersNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='UsersScreen'>
      <Stack.Screen name='UsersScreen' component={UsersScreen} />
      <Stack.Screen name='AddNewUser' component={AddNewUser} />
    </Stack.Navigator>
  )
}


export const InventoryNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='InventoryScreen'>
      <Stack.Screen name='InventoryScreen' component={InventoryScreen} />
      <Stack.Screen name='AddNewItemScreen' component={AddNewItemScreen} />
      <Stack.Screen name='ItemDetailsScreen' component={ItemDetailsScreen} />
    </Stack.Navigator>
  )
}

export const DispatchNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='DispatchRecords'>
      <Stack.Screen name='DispatchRecords' component={DispatchRecords} />
      <Stack.Screen name='DispatchItem' component={DispatchItem} />
    </Stack.Navigator>
  )
}

export const PaymentNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='PaymentsScreen'>
      <Stack.Screen name='PaymentsScreen' component={PaymentsScreen} />
      <Stack.Screen name='AddPaymentScreen' component={AddPaymentScreen} />
    </Stack.Navigator>
  )
}

const AdminBottomTabs = () => {
  const insets = useSafeAreaInsets();
  const bottomInset = Platform.OS === 'android' ? insets.bottom : 10;

  const defaultTabBarStyle = {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
    height: 60 + bottomInset,
    paddingBottom: bottomInset,
    paddingTop: 8,
    elevation: 8,
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: Colors.primaryContainer,
        tabBarInactiveTintColor: Colors.secondary,
        tabBarLabelStyle: {
          ...Typography.labelCaps,
          fontSize: 10,
          marginTop: 4,
        },
        tabBarStyle: defaultTabBarStyle,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={AdminNavigator}
        options={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Icon name="dashboard" size={24} color={color} style={focused && { fontVariationSettings: "'FILL' 1" }} />
          ),
          tabBarStyle: (() => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'Dashboard';
            if (routeName === 'ProfileScreen' || routeName === 'NotificationsScreen') {
              return { display: 'none' };
            }
            return defaultTabBarStyle;
          })(),
        })}
      />
      <Tab.Screen
        name="UsersScreen"
        component={UsersNavigator}
        options={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Icon name="group" size={24} color={color} style={focused && { fontVariationSettings: "'FILL' 1" }} />
          ),
          tabBarStyle: (() => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'UsersScreen';
            if (routeName === 'AddNewUser') {
              return { display: 'none' };
            }
            return defaultTabBarStyle;
          })(),
        })}
      />
      <Tab.Screen
        name="Inventory"
        component={InventoryNavigator}
        options={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Icon name="inventory-2" size={24} color={color} style={focused && { fontVariationSettings: "'FILL' 1" }} />
          ),
          tabBarStyle: (() => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'Inventory';
            if (routeName === 'AddNewItemScreen' || routeName === 'ItemDetailsScreen') {
              return { display: 'none' };
            }
            return defaultTabBarStyle;
          })(),
        })}
      />
      <Tab.Screen
        name="Dispatch"
        component={DispatchNavigator}
        options={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Icon name="local-shipping" size={24} color={color} style={focused && { fontVariationSettings: "'FILL' 1" }} />
          ),
          tabBarStyle: (() => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'Dispatch';
            if (routeName === 'DispatchItem') {
              return { display: 'none' };
            }
            return defaultTabBarStyle;
          })(),
        })}
      />
      <Tab.Screen
        name="Payments"
        component={PaymentNavigator}
        options={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Icon name="payments" size={24} color={color} style={focused && { fontVariationSettings: "'FILL' 1" }} />
          ),
          tabBarStyle: (() => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'Payments';
            if (routeName === 'AddPaymentScreen') {
              return { display: 'none' };
            }
            return defaultTabBarStyle;
          })(),
        })}
      />
      {/* <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={({ route }) => ({
          tabBarIcon: ({ focused, color }) => (
            <Icon name="person" size={24} color={color} style={focused && { fontVariationSettings: "'FILL' 1" }} />
          ),
          tabBarStyle: hideForScreens(route),
        })}
      /> */}
    </Tab.Navigator>
  );
};

export default AdminBottomTabs;