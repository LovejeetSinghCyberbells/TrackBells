import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/common/LoginScreen';
import AdminDashboard from '../screens/admin/AdminHomeScreen';
import Users from '../screens/admin/ManageUsersScreen';
import AddNewUser from '../screens/admin/AddNewUsersScreen';
import UserHomeScreen from '../screens/user/UserHomeScreen';
import InventoryScreen from '../screens/common/InventoryScreen';
import AddNewItemScreen from '../screens/common/AddNewItemScreen';
import ItemDetailsScreen from '../screens/common/ItemDetailsScreen';
import DispatchItem from '../screens/common/DispatchItem';
import DispatchRecordScreen from '../screens/common/DispatchRecordScreen';
import PaymentsScreen from '../screens/common/PaymentsScreen';
import AddPaymentScreen from '../screens/common/AddPaymentScreen';
import AllRecordsScreen from '../screens/common/AllRecordsScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import ProfileScreen from '../screens/common/ProfileScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="Users" component={Users} />
        <Stack.Screen name="AddNewUser" component={AddNewUser} />
        <Stack.Screen name="UserHome" component={UserHomeScreen} />
        <Stack.Screen name="Inventory" component={InventoryScreen} />
        <Stack.Screen name="AddNewItem" component={AddNewItemScreen} />
        <Stack.Screen name="ItemDetails" component={ItemDetailsScreen} />
        <Stack.Screen name="DispatchItem" component={DispatchItem} />
        <Stack.Screen name="DispatchRecords" component={DispatchRecordScreen} />
        <Stack.Screen name="Payments" component={PaymentsScreen} />
        <Stack.Screen name="AddPayment" component={AddPaymentScreen} />
        <Stack.Screen name="AllRecords" component={AllRecordsScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;