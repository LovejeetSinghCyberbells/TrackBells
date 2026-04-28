import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const NotificationsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Low Stock Alert: SKU-204',
      message: 'Inventory below threshold for aisle 4B. Immediate replenishment required.',
      time: '2m ago',
      type: 'stock',
      isRead: false,
      icon: 'inventory-2',
      iconBg: Colors.primaryContainer,
      iconColor: Colors.white,
      group: 'today',
    },
    {
      id: 2,
      title: 'Payment Received',
      message: 'Deposit of $4,250.00 confirmed for Order #8824-A.',
      time: '1h ago',
      type: 'payment',
      isRead: true,
      icon: 'payments',
      iconBg: Colors.tertiary,
      iconColor: Colors.white,
      group: 'today',
    },
    {
      id: 3,
      title: 'Batch Dispatched',
      message: 'Batch #449 is now in transit to North Distribution Hub.',
      time: '4h ago',
      type: 'dispatch',
      isRead: true,
      icon: 'local-shipping',
      iconBg: '#3b82f6',
      iconColor: Colors.white,
      group: 'earlier',
    },
    {
      id: 4,
      title: 'Refund Processed',
      message: 'A refund of $120.00 was issued to Customer ID 992-K.',
      time: 'Yesterday',
      type: 'refund',
      isRead: true,
      icon: 'trending-down',
      iconBg: Colors.error,
      iconColor: Colors.white,
      group: 'earlier',
    },
    {
      id: 5,
      title: 'System Maintenance',
      message: 'Warehouse management system successfully updated to v4.2.1.',
      time: 'Oct 12',
      type: 'system',
      isRead: true,
      icon: 'settings',
      iconBg: Colors.secondaryContainer,
      iconColor: Colors.onSecondaryContainer,
      group: 'earlier',
    },
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const todayNotifications = notifications.filter(n => n.group === 'today');
  const earlierNotifications = notifications.filter(n => n.group === 'earlier');

  const NotificationCard = ({ notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        !notification.isRead && styles.notificationCardUnread,
      ]}
      activeOpacity={0.75}
      onPress={() => markAsRead(notification.id)}
    >
      {/* Unread indicator */}
      {!notification.isRead && <View style={styles.unreadBar} />}

      {/* Icon */}
      <View style={[styles.notificationIcon, { backgroundColor: notification.iconBg }]}>
        <Icon name={notification.icon} size={20} color={notification.iconColor} />
      </View>

      {/* Content */}
      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <Text style={styles.notificationTitle} numberOfLines={1}>
            {notification.title}
          </Text>
          <Text style={styles.notificationTime}>{notification.time}</Text>
        </View>
        <Text style={styles.notificationMessage} numberOfLines={2}>
          {notification.message}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper scrollable={true}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon name="arrow-back" size={24} color={Colors.white} />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Notifications</Text>
          </View>
          <View style={{ width: 24 }} />
        </View>
      </View>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Today */}
        {todayNotifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>TODAY</Text>
            <View style={styles.notificationsList}>
              {todayNotifications.map(n => (
                <NotificationCard key={n.id} notification={n} />
              ))}
            </View>
          </View>
        )}

        {/* Earlier */}
        {earlierNotifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EARLIER</Text>
            <View style={styles.notificationsList}>
              {earlierNotifications.map(n => (
                <NotificationCard key={n.id} notification={n} />
              ))}
            </View>
          </View>
        )}

        <View style={{ height: Spacing.lg }} />
      </View>
    </ScreenWrapper>
  );
};

const styles = {
  // ── Header ────────────────────────────────────────────────────────────────
  headerContainer: {
    backgroundColor: '#1A1A1A',
    marginTop: -Spacing.sm,
    marginHorizontal: -Spacing.marginMobile,
    paddingTop: Platform.OS === 'ios' ? Spacing.sm : Spacing.sm,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    height: 56,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  headerTitle: {
    ...Typography.h3,
    fontWeight: '700',
    color: Colors.white,
  },
  unreadCountBadge: {
    minWidth: 20,
    height: 20,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadCountText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.white,
  },
  markAllText: {
    ...Typography.bodySm,
    fontWeight: '600',
    color: Colors.primaryContainer,
    fontSize: 12,
  },

  // ── Content ───────────────────────────────────────────────────────────────
  contentContainer: {
    flex: 1,
    paddingTop: Spacing.md,
    gap: Spacing.base,

  },

  // ── Sections ──────────────────────────────────────────────────────────────
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    letterSpacing: 0.8,
    fontSize: 10,
  },

  // ── Notification Cards ────────────────────────────────────────────────────
  notificationsList: {
    gap: Spacing.sm,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    overflow: 'hidden',
    position: 'relative',
  },
  notificationCardUnread: {
    backgroundColor: '#FFF3EE',
    borderColor: Colors.primaryFixed,
  },

  // Left accent bar on unread cards
  unreadBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: Colors.primaryContainer,
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
  },

  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  notificationContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.xs,
  },
  notificationTitle: {
    ...Typography.bodySm,
    fontWeight: '700',
    color: Colors.onSurface,
    flex: 1,
  },
  notificationTime: {
    ...Typography.bodySm,
    fontSize: 11,
    color: Colors.secondary,
    flexShrink: 0,
  },
  notificationMessage: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    lineHeight: 18,
  },
};

export default NotificationsScreen;