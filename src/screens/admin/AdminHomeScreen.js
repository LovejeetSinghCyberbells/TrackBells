import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const AdminDashboard = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const statsCards = [
    { id: 1, icon: 'group', value: '1,284', label: 'Total Users', accentColor: Colors.primaryContainer },
    { id: 2, icon: 'inventory-2', value: '8,540', label: 'Total Items', accentColor: Colors.primaryContainer },
    { id: 3, icon: 'payments', value: '₹45.2L', label: 'Stock Value', accentColor: '#f59e0b' },
    { id: 4, icon: 'trending-up', value: '₹12.4L', label: 'Payments In', accentColor: '#10b981' },
    { id: 5, icon: 'trending-down', value: '₹4.8L', label: 'Payments Out', accentColor: Colors.error },
  ];

  const categoryData = [
    { name: 'Electronics', percentage: 45, color: Colors.primaryContainer },
    { name: 'Apparel', percentage: 30, color: Colors.tertiaryContainer },
    { name: 'Others', percentage: 25, color: Colors.secondary },
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'Rahul Verma',
      action: 'initiated inventory',
      target: 'Dispatch',
      time: '2 mins ago',
      sku: 'SKU #8821',
      type: 'Dispatch',
      typeColor: '#3b82f6',
      typeBg: '#dbeafe',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIGkAJP7LKGJfspyujfbuXp1pPCtjgXGKvH3sVg0WFP6zP_7ZlAFhSpudcnVYPJL9Ou0DGVH05c3QFFuARswZ7oBCUImu6LyFwrgPMW5Oi0wGfirqu1I3hpghkKPm-5e_mybhB0LcfSnwXKqD9vjs4O6mdq1D8ibBcmnuywoQtnJxCY2O_ozpEwewINvnnmfUbjtgWyqEJwH1DTxwZJ44-0rbtBvI2YI69Fj0YBJEchr7HMA3j1RsyqZEq9eYUk4gjR2skmsLBfzA',
    },
    {
      id: 2,
      user: 'Anjali Singh',
      action: 'confirmed stock',
      target: 'In',
      time: '15 mins ago',
      sku: 'SKU #4410',
      type: 'In',
      typeColor: '#10b981',
      typeBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYYhoYMZvefYkVqDkU79CTpMizXbXeeiTRk99u88PinnUmQbN2FAV5tbUe-BnkDvb846wT664NrayWUpC_ZDWI9Foj6zouBkWUZcfRU-517jfEtztUg-iMA9EDmzrTOm9T6CVbjsER3WmpKLCJO4Sb2m8-URx23I8GaC0qeX0RfRcdbPg6TLmLq3MqzQSWT9vZa_QJk4nVbP_YY64tIswOgL6tjTYqKe0vBe1rBW_716zfZClMOxucmXNuFxNCFIUgSQEBvLmRQ3o',
    },
    {
      id: 3,
      user: 'Admin User',
      action: 'processed payment',
      target: 'Out',
      time: '1 hour ago',
      sku: 'Order #XP99',
      type: 'Out',
      typeColor: '#ef4444',
      typeBg: '#fee2e2',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLP67F5HOGAdNS8na1xhXazBJytd6PO9AxpDfRCtMuZ2xQsWAe6aaU8B9THjy5g49FgJYai5T8CeQ5NC9tVTndN4N77R47r-OFm3EDyHUJh6lu7Qyi6fLfnKhYjSh6Tlt1MSP5clzETh9t0DfBjPhYQEg29ciCEt0snBvQmf3xJjitxSYGDOjcGr4eSqO3Rhd3YAUSMsGqN4708Qh18Ai49yhwcj4OI0GS3OUWmOsMFMr1yRxLGptZmL6-Uf9UjmXvR1042lHu3VY',
    },
  ];

  // Bar chart data (normalised 0–1)
  const chartData = [
    { month: 'JAN', h: 0.50 },
    { month: 'MAR', h: 0.65 },
    { month: 'MAY', h: 0.45 },
    { month: 'JUL', h: 0.80 },
    { month: 'SEP', h: 0.60 },
    { month: 'NOV', h: 0.90 },
  ];
  const BAR_MAX_H = 64;

  return (
    <ScreenWrapper scrollable={true}>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.userInfo} onPress={() => navigation.navigate('ProfileScreen')}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpLEACKXuMV2kST3l3fD1fYtTMOVdBNEPH8Sqym15SQI8ev0kxsGzdRQsH8j1ajeUTYq4RwAFay5ggpN1Av-gnjzbPCnk8NAlYdMlR49i2XhN4gGTUtkHG02b4mg1pWHLm4r6Eih1TVGtxNveSecLiDEXizTje2iO32iYQ0NsN8tJjuc19dh8HYLUfa2UElNj37PxxCFuMMgMYFTEd9XCvcOphQastWlPzzkSnwLJ09tokj_w1QmPK0ogUS7kMOmuMYhs1pYPudrU' }}
                style={styles.avatar}
              />
            </View>
            <View>
              <Text style={styles.greeting}>Good Morning, Admin 👑</Text>
              <Text style={styles.location}>Warehouse Central Hub</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => navigation.navigate('NotificationsScreen')}
          >
            <Icon name="notifications" size={22} color={Colors.white} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={18} color="#64748b" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search SKU, Users or Transactions..."
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* ── Stats ──────────────────────────────────────────────────────────── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statsScroll}
        contentContainerStyle={styles.statsContent}
      >
        {statsCards.map(card => (
          <View key={card.id} style={styles.statCard}>
            <View style={[styles.statAccentBar, { backgroundColor: card.accentColor }]} />
            <View style={[styles.statIconChip, { backgroundColor: `${card.accentColor}18` }]}>
              <Icon name={card.icon} size={16} color={card.accentColor} />
            </View>
            <Text style={styles.statValue}>{card.value}</Text>
            <Text style={styles.statLabel}>{card.label}</Text>
          </View>
        ))}
      </ScrollView>

      {/* ── Platform Overview ──────────────────────────────────────────────── */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Platform Overview</Text>
          <Icon name="more-horiz" size={20} color={Colors.secondary} />
        </View>

        {/* Bar chart + legend */}
        <View style={styles.chartRow}>
          <View style={styles.barsArea}>
            {chartData.map(d => (
              <View key={d.month} style={styles.barColumn}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { height: d.h * BAR_MAX_H },
                      d.month === 'NOV' && styles.barFillAccent,
                    ]}
                  />
                </View>
                <Text style={styles.barLabel}>{d.month}</Text>
              </View>
            ))}
          </View>

          <View style={styles.legendArea}>
            <Text style={[Typography.labelCaps, { color: Colors.secondary, fontSize: 9, marginBottom: Spacing.sm }]}>
              CATEGORIES
            </Text>
            {categoryData.map((item, idx) => (
              <View key={idx} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                <Text style={styles.legendName}>{item.name}</Text>
                <Text style={styles.legendPct}>{item.percentage}%</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* ── Recent Activity ────────────────────────────────────────────────── */}
      <View style={styles.activitySection}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.cardTitle}>Recent Activity</Text>
        </View>

        <View style={styles.activityList}>
          {recentActivities.map(activity => (
            <View key={activity.id} style={styles.activityItem}>
              <Image source={{ uri: activity.avatar }} style={styles.activityAvatar} />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>
                  <Text style={{ fontWeight: '700' }}>{activity.user}</Text>
                  {' '}{activity.action}{' '}
                  <Text style={{ fontWeight: '700' }}>{activity.target}</Text>
                </Text>
                <Text style={styles.activityMeta}>
                  {activity.time} • {activity.sku}
                </Text>
              </View>
              <View style={[styles.activityBadge, { backgroundColor: activity.typeBg }]}>
                <Text style={[styles.activityBadgeText, { color: activity.typeColor }]}>
                  {activity.type}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = {
  // Header
  headerContainer: {
    backgroundColor: '#0f172a',
    marginTop: -Spacing.sm,
    marginHorizontal: -Spacing.marginMobile,
    paddingTop: Platform.OS === 'ios' ? 48 : 24,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    marginBottom: Spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatarContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
  },
  avatar: { width: '100%', height: '100%' },
  greeting: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.white,
  },
  location: {
    ...Typography.bodySm,
    color: '#94a3b8',
    marginTop: 1,
  },
  notificationButton: {
    position: 'relative',
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 16,
    height: 16,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0f172a',
  },
  notificationCount: {
    fontSize: 8,
    fontWeight: '800',
    color: Colors.white,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    marginHorizontal: Spacing.marginMobile,
    paddingLeft: 14,
  },
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    paddingRight: 14,
    ...Typography.bodySm,
    color: Colors.white,
  },

  // Stats
  statsScroll: { marginTop: Spacing.base },
  statsContent: {
    paddingHorizontal: Spacing.marginMobile,
    gap: Spacing.sm,
    paddingBottom: Spacing.base,
  },
  statCard: {
    minWidth: 140,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    padding: Spacing.sm,
    overflow: 'hidden',
    position: 'relative',
    gap: Spacing.xs,
  },
  statAccentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  statIconChip: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xs,
  },
  statValue: {
    ...Typography.numericData,
    color: Colors.onSurface,
    fontSize: 18,
  },
  statLabel: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    fontSize: 9,
    letterSpacing: 0.5,
  },

  // Shared card
  card: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    padding: Spacing.md,
    marginTop: Spacing.base,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.onSurface,
    fontSize: 16,
  },

  // Chart
  chartRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-end',
  },
  barsArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  barTrack: {
    width: '100%',
    height: 64,
    backgroundColor: Colors.neutral200,
    borderRadius: 4,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: `${Colors.primaryContainer}50`,
    borderRadius: 4,
  },
  barFillAccent: {
    backgroundColor: Colors.primaryContainer,
  },
  barLabel: {
    ...Typography.labelCaps,
    fontSize: 7,
    color: Colors.secondary,
    letterSpacing: 0.3,
  },
  legendArea: {
    width: 110,
    gap: Spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendName: {
    ...Typography.bodySm,
    color: Colors.secondary,
    flex: 1,
    fontSize: 12,
  },
  legendPct: {
    ...Typography.numericData,
    fontSize: 12,
    color: Colors.onSurface,
  },

  // Activity
  activitySection: { marginTop: Spacing.base, paddingBottom: 80 },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  viewAllText: {
    ...Typography.labelCaps,
    color: Colors.primaryContainer,
    fontSize: 10,
  },
  activityList: { gap: Spacing.sm },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.white,
    padding: Spacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  activityAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  activityContent: { flex: 1 },
  activityText: {
    ...Typography.bodySm,
    color: Colors.onSurface,
  },
  activityMeta: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    fontSize: 10,
    marginTop: 3,
  },
  activityBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 999,
  },
  activityBadgeText: {
    ...Typography.labelCaps,
    fontSize: 10,
  },

  // FAB
  fabButton: {
    position: 'absolute',
    right: Spacing.marginMobile,
    bottom: Platform.OS === 'ios' ? 40 : 24,
    width: 56,
    height: 56,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
};

export default AdminDashboard;