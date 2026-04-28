import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const UserHomeScreen = ({navigation}) => {
  // Stats data
  const stats = [
    { label: 'TOTAL ITEMS', value: '1,240', icon: 'inventory_2', trend: '+2.4%', trendUp: true },
    { label: 'STOCK VALUE', value: '₹45.2L', icon: 'payments', trend: 'ESTIMATED', trendUp: null },
    { label: 'IN TODAY', value: '148', icon: 'arrow-downward', status: 'ACTIVE', statusColor: '#10b981' },
    { label: 'OUT TODAY', value: '92', icon: 'arrow-upward', status: 'PENDING', statusColor: '#f43f5e' },
  ];

  // Recent items data
  const recentItems = [
    {
      id: 1,
      name: 'Industrial Air Filter',
      sku: 'IND-4029-FL',
      price: '₹4,200',
      status: 'IN STOCK',
      statusColor: '#10b981',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1Bo3TBQos1qw68QXUGHDjJLXFdvkqzdONlUvu3ezQ6tx0ZPJ4ldRFmTiSoivAZ87u5C4F0IoFfbNMJ4oF2M3enIpO-iv2kARxKKadwxpM2ktmfP3yh2tc3ZKw0yyI984XDKZiRl8v7vi47Tptk9ApZB9h8vUKsN0AXOO3znkmCF9dipVT7KUp0eSE7le-dIvNHujlYYeG-bsyGNh6Y_Eod3e67OxG54q5frJUqOFuo-p4-eOJ_7Dvvd_ZbE8B8OpjrfM0umMgsjo',
    },
    {
      id: 2,
      name: 'Power Drill Pro-V2',
      sku: 'TOOL-9901-X',
      price: '₹12,499',
      status: 'LOW STOCK',
      statusColor: Colors.primaryContainer,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7FMGZserzc8vS6QPTqppQ8JXHSnnyvBBCfAm0wy7T0TXdn0ztRila8ObuxPLLZTg6eYi1D-mQxVGfwdedaxZ4eNOB2CvTaBxrtghykPiJMo1rjYKacszSa72X9DtADrvFy6BNHELyIZ4_BcmW-wojP75FnJ6QjsDWu4cfUnlF6BWNgsrW32WwJ50CUkYV0l6pywZNSkm3nZYJmg99OjqWVuTNCknCT3C_ced0l64Q93969dHHyWQ85nibAHhYttDCfaJSKpLja7Q',
    },
    {
      id: 3,
      name: 'Copper Wire Spool',
      sku: 'ELEC-0051-M',
      price: '₹850',
      status: 'IN STOCK',
      statusColor: '#10b981',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDp5IEU6uo0ABcUNRpJ88e7817L6aI0oLHGJmjkMzlIgWSKqpEyaktf6U7Ep4BdW76qdeJT9RAuI893P9rBRIh33LdNw93USfy7f0fSRFu5GwQBzN6DExOHdcw8XCvb1p9AXttaY74526VggXzHPop_22n8dKh0p4xIx7RK3t6aMbv1P_tItovLiI4PvWxszRgqvLzAvuB_B7pUamXJD2GX8QXJ-QO7J24H8MPLvQHHKjatEIoo9-G6JEliFbzkv7C-m_HMlfxMAIA',
    },
  ];

  return (
    <ScreenWrapper scrollable={true}>
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>Morning, Logistics Pro</Text>
            <Text style={styles.headerSubtitle}>Ready for the day's operations?</Text>
          </View>
          <TouchableOpacity style={styles.notificationIcon} onPress={()=> navigation.navigate('NotificationsScreen')}>
            <Icon name="notifications" size={24} color={Colors.primaryContainer} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Icon name="search" size={20} color="#64748b" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search inventory, SKUs, orders..."
              placeholderTextColor="#64748b"
            />
          </View>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        {stats.map((item, index) => (
          <View key={index} style={styles.statCard}>

            {/* Colored top-edge accent bar */}
            <View style={[
              styles.statAccentBar,
              {
                backgroundColor:
                  item.status === 'ACTIVE' ? '#10b981' :
                    item.status === 'PENDING' ? '#f43f5e' :
                      item.trendUp ? Colors.primaryContainer :
                        Colors.secondary,
              }
            ]} />

            {/* Header: label + icon chip */}
            <View style={styles.statHeader}>
              <Text style={styles.statLabel}>{item.label}</Text>
              <View style={styles.statIconChip}>
                <Icon name={item.icon} size={14} color={Colors.secondary} />
              </View>
            </View>

            {/* Value */}
            <Text style={styles.statValue}>{item.value}</Text>

            {/* Trend row */}
            {item.trend && (
              <View style={styles.trendContainer}>
                {item.trendUp !== null && (
                  <Icon
                    name={item.trendUp ? 'trending-up' : 'trending-down'}
                    size={12}
                    color={item.trendUp ? Colors.primaryContainer : Colors.error}
                  />
                )}
                <Text style={[
                  styles.trendText,
                  item.trendUp ? styles.trendUp : styles.trendNeutral,
                ]}>
                  {item.trend}
                </Text>
              </View>
            )}

            {/* Status badge — pill style */}
            {item.status && (
              <View style={[
                styles.statusBadge,
                {
                  backgroundColor: item.status === 'ACTIVE' ? '#d1fae5' : '#ffe4e6',
                  borderColor: item.status === 'ACTIVE' ? '#6ee7b7' : '#fda4af',
                }
              ]}>
                {/* Pulse dot */}
                <View style={[styles.statusDot, { backgroundColor: item.statusColor }]} />
                <Text style={[styles.statusText, { color: item.statusColor }]}>
                  {item.status}
                </Text>
              </View>
            )}

          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll}>
          <TouchableOpacity style={styles.primaryActionButton} onPress={()=>navigation.navigate('AddNewItemScreen')}>
            <Icon name="add-box" size={20} color={Colors.white} />
            <Text style={styles.primaryActionText}>New Batch</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.primaryActionButton}  onPress={()=>navigation.navigate('DispatchItem')}>
            <Icon name="local-shipping" size={20} color={Colors.white} />
            <Text style={styles.primaryActionText}>Dispatch</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Recent Items */}
      <View style={styles.recentItemsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Items</Text>
          <TouchableOpacity onPress={()=>navigation.navigate('InventoryScreen')}>
            <Text style={styles.seeAllLink}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.itemsList}>
          {recentItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.itemCard}  onPress={()=>navigation.navigate('ItemDetailsScreen')}>
              <View style={styles.itemImage}>
                <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSku}>SKU: {item.sku}</Text>
              </View>
              <View style={styles.itemPriceContainer}>
                <Text style={styles.itemPrice}>{item.price}</Text>
                {item.status === 'LOW STOCK' ? (
                  <View style={styles.lowStockBadge}>
                    <Text style={styles.lowStockText}>{item.status}</Text>
                  </View>
                ) : (
                  <Text style={styles.inStockText}>{item.status}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Pending Dispatch */}
      <View style={styles.dispatchSection}>
        <Text style={styles.sectionTitle}>Pending Dispatch</Text>

        <View style={styles.dispatchGrid}>
          {/* Truck Arrival Card */}
          <View style={styles.truckCard}>
            <View>
              <Text style={styles.truckLabel}>NEXT TRUCK ARRIVAL</Text>
              <View style={styles.truckTimeContainer}>
                <Text style={styles.truckTime}>14:30</Text>
                <Text style={styles.truckETA}>(In 45m)</Text>
              </View>
            </View>
            <View style={styles.truckIcon}>
              <Icon name="local-shipping" size={24} color={Colors.white} />
            </View>
          </View>

          {/* Zone Cards */}
          <View style={styles.zoneCard}>
            <Text style={styles.zoneLabel}>ZONE A</Text>
            <Text style={styles.zoneValue}>12 Orders</Text>
          </View>

          <View style={styles.zoneCard}>
            <Text style={styles.zoneLabel}>ZONE B</Text>
            <Text style={styles.zoneValue}>8 Orders</Text>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = {
  // Header Styles
  headerContainer: {
    backgroundColor: '#1a1a1a',
    marginTop: -Spacing.sm,
    marginHorizontal: -Spacing.marginMobile,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    ...Typography.bodySm,
    color: '#94a3b8',
    marginTop: Spacing.xs,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  searchContainer: {
    paddingHorizontal: Spacing.marginMobile,
  },
  searchWrapper: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: 16,
    top: 14,
    zIndex: 1,
  },
  searchInput: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingVertical: 14,
    paddingLeft: 48,
    paddingRight: 16,
    color: Colors.white,
    ...Typography.bodyMd,
  },

  // Stats Grid Styles
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,                        // cleaner than negative margins
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },

  statCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 14,
    padding: Spacing.md,
    width: '48%',                   // gap handles spacing; no paddingHorizontal hack
    overflow: 'hidden',
    position: 'relative',
    // subtle lift shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },

  // NEW — thin colored bar along the top edge
  statAccentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },

  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,          // push below accent bar
    marginBottom: Spacing.sm,
  },

  statLabel: {
    ...Typography.labelCaps,
    fontSize: 9,
    letterSpacing: 0.8,
    color: Colors.onSecondaryContainer,
    flex: 1,
    marginRight: 4,
  },

  // NEW — icon inside a soft chip background
  statIconChip: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.neutral200,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statValue: {
    ...Typography.numericData,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: Colors.onBackground,
    marginBottom: Spacing.sm,
  },

  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  trendText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  trendUp: {
    color: Colors.primaryContainer,
  },

  trendNeutral: {
    color: Colors.onSecondaryContainer,
  },

  // UPDATED — pill badge with border + dot
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
    gap: 4,
  },

  // NEW — small pulse dot inside badge
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },

  // Quick Actions Styles
  quickActionsSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.onBackground,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  seeAllLink: {
    ...Typography.bodySm,
    fontWeight: 'bold',
    color: Colors.primaryContainer,
  },
  actionsScroll: {
    flexDirection: 'row',
  },
  primaryActionButton: {
    backgroundColor: Colors.primaryContainer,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  primaryActionText: {
    ...Typography.bodySm,
    fontWeight: 'bold',
    color: Colors.white,
    marginLeft: Spacing.xs,
  },
  secondaryActionButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  secondaryActionText: {
    ...Typography.bodySm,
    fontWeight: '600',
    color: Colors.onBackground,
    marginLeft: Spacing.xs,
  },

  // Recent Items Styles
  recentItemsSection: {
    marginBottom: Spacing.lg,
  },
  itemsList: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 12,
    overflow: 'hidden',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  },
  itemImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: Colors.neutral200,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  itemInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  itemName: {
    ...Typography.bodyMd,
    fontWeight: 'bold',
    color: Colors.onBackground,
  },
  itemSku: {
    ...Typography.bodySm,
    color: Colors.onSecondaryContainer,
  },
  itemPriceContainer: {
    alignItems: 'flex-end',
  },
  itemPrice: {
    ...Typography.numericData,
    fontSize: 16,
    color: Colors.onBackground,
  },
  lowStockBadge: {
    backgroundColor: `${Colors.primaryContainer}20`,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  lowStockText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.primaryContainer,
  },
  inStockText: {
    ...Typography.labelCaps,
    fontSize: 10,
    color: '#10b981',
  },

  // Dispatch Section Styles
  dispatchSection: {
    marginBottom: Spacing.lg,
  },
  dispatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs / 2,
  },
  truckCard: {
    width: '100%',
    backgroundColor: '#1A1A1A',
    padding: Spacing.md,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.gutter,
    marginHorizontal: Spacing.xs / 2,
  },
  truckLabel: {
    ...Typography.labelCaps,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: Spacing.xs,
  },
  truckTimeContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  truckTime: {
    ...Typography.h2,
    color: Colors.white,
  },
  truckETA: {
    ...Typography.bodySm,
    color: 'rgba(255,255,255,0.6)',
    marginLeft: Spacing.xs,
  },
  truckIcon: {
    width: 48,
    height: 48,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoneCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    padding: Spacing.md,
    borderRadius: 12,
    marginHorizontal: Spacing.xs / 2,
  },
  zoneLabel: {
    ...Typography.labelCaps,
    color: Colors.onSecondaryContainer,
    marginBottom: Spacing.xs,
  },
  zoneValue: {
    ...Typography.h3,
    color: Colors.onBackground,
  },

  // Bottom Navigation Styles
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: Spacing.gutter,
    paddingVertical: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 34 : Spacing.sm,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xs,
  },
  activeIcon: {
    fontVariationSettings: "'FILL' 1",
  },
  navLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 4,
    color: '#9ca3af',
  },
  activeNavLabel: {
    color: Colors.primaryContainer,
  },

  // FAB Button Styles
  fabButton: {
    position: 'absolute',
    right: Spacing.marginMobile,
    bottom: Platform.OS === 'ios' ? 90 : 80,
    width: 56,
    height: 56,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
};

export default UserHomeScreen;