import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  Alert,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const Profile = ({ navigation }) => {
  const user = {
    name: 'Alex Rodriguez',
    role: 'Staff',
    email: 'alex.r@TrackBells.com',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnFH0AJDtx7Nkb9dJfYgAoLqJP1cpjaWYooVyOD9JFN1G3NYjsw2-U592amkzFl8GL8fnYa7ovvWQYtCNuAJuSPBcfATHSfrQ9YZNjXtWY9K6U4duKbYu15nqzHtiKz7XTwyUbKi2wb9jLa6WeJJ4bqsZuHTZ0Qs_j28-lIAeEm9xf3Mohe7yIkuTxcUOdhuYcDxLGqseYr7XO_hcNTLUzCkH5kg9PFbJdOwyO8nn7Oc2NukWqYkP9QX-4tKSEbBrwIC7iSaJa7r4',
  };

  const menuSections = [
    {
      title: 'MY ACCOUNT',
      items: [
        { id: 1, icon: 'person', label: 'Edit Profile', screen: 'EditProfile' },
        { id: 2, icon: 'lock', label: 'Change Password', screen: 'ChangePassword' },
      ],
    },
    {
      title: 'PREFERENCES',
      items: [
        { id: 3, icon: 'notifications', label: 'Notifications', screen: 'Notifications' },
        { id: 4, icon: 'language', label: 'Language', screen: 'Language' },
        { id: 5, icon: 'payments', label: 'Currency Display', screen: 'CurrencyDisplay' },
      ],
    },
    {
      title: 'SUPPORT',
      items: [
        { id: 6, icon: 'help-outline', label: 'Help Center', screen: 'HelpCenter' },
        { id: 7, icon: 'support-agent', label: 'Contact Admin', screen: 'ContactAdmin' },
      ],
    },
  ];

  const handleMenuPress = () => {
    console.log('Menu pressed');
  };

  const handleSettingsPress = () => {
    console.log('Settings pressed');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleMenuItemPress = (item) => {
    console.log(`Navigating to ${item.screen}`);
    // navigation.navigate(item.screen);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            console.log('User logged out');
            // navigation.replace('Login');
          }
        },
      ]
    );
  };

  const MenuItem = ({ item, isLast }) => (
    <>
      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => handleMenuItemPress(item)}
      >
        <View style={styles.menuItemLeft}>
          <Icon name={item.icon} size={20} color={Colors.secondary} />
          <Text style={styles.menuItemLabel}>{item.label}</Text>
        </View>
        <Icon name="chevron-right" size={20} color={Colors.primary} />
      </TouchableOpacity>
      {!isLast && <View style={styles.menuDivider} />}
    </>
  );

  return (
    <ScreenWrapper scrollable={true}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
      </View>

      <View style={styles.contentContainer}>
        {/* User Profile Header Section */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarBorder}>
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            </View>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{user.role}</Text>
          </View>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>

        {/* Settings Groups Container */}
        <View style={styles.menuContainer}>
          {menuSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.menuSection}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.sectionCard}>
                {section.items.map((item, itemIndex) => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    isLast={itemIndex === section.items.length - 1}
                  />
                ))}
              </View>
            </View>
          ))}

          {/* Logout Button */}
          <View style={styles.logoutSection}>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Icon name="logout" size={20} color={Colors.error} />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Spacer for bottom */}
        <View style={styles.spacer} />
      </View>
    </ScreenWrapper>
  );
};

const styles = {
  // Header Styles
  headerContainer: {
    backgroundColor: '#1A1A1A',
    marginTop: -Spacing.sm,
    marginHorizontal: -Spacing.marginMobile,
    paddingTop: Platform.OS === 'ios' ? Spacing.sm : Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    height: 64,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  headerTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.white,
  },

  // Content Container
  contentContainer: {
    flex: 1,
  },

  // Profile Header
  profileHeader: {
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    paddingTop: Spacing.gutter,
    paddingBottom: Spacing.xl,
    marginHorizontal: -Spacing.marginMobile,
  },
  avatarContainer: {
    marginBottom: Spacing.gutter,
  },
  avatarBorder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: Colors.primary,
    padding: 4,
    backgroundColor: '#1A1A1A',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 48,
  },
  userName: {
    ...Typography.h2,
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  roleBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.gutter,
    paddingVertical: Spacing.xs,
    borderRadius: 999,
    marginBottom: Spacing.xs,
  },
  roleText: {
    ...Typography.labelCaps,
    color: Colors.white,
  },
  userEmail: {
    ...Typography.bodySm,
    color: Colors.secondaryFixed,
  },

  // Menu Container
  menuContainer: {
    paddingHorizontal: Spacing.marginMobile,
    marginTop: Spacing.md,
  },
  menuSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.xs,
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.gutter,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutter,
  },
  menuItemLabel: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  menuDivider: {
    height: 1,
    backgroundColor: Colors.background,
    marginLeft: 64,
  },

  // Logout Section
  logoutSection: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    paddingVertical: Spacing.gutter,
    borderRadius: 999,
  },
  logoutText: {
    ...Typography.bodyMd,
    fontWeight: 'bold',
    color: Colors.error,
  },

  // Spacer
  spacer: {
    height: Spacing.lg,
  },
};

export default Profile;