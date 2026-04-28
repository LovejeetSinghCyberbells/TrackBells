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

const DispatchRecords = ({ navigation }) => {
  const [dateRange] = useState('May 20, 2024 — May 24, 2024');
  const [totalDispatches] = useState(24);

  const dispatchRecords = [
    {
      id: 1,
      itemName: 'Impact Drill v2',
      quantity: 12,
      time: '10:30 AM',
      recipient: 'North Warehouse',
      type: 'External',
      typeColor: Colors.primary,
      typeBg: '#ffede8',
    },
    {
      id: 2,
      itemName: 'Precision Saw',
      quantity: 5,
      time: '09:15 AM',
      recipient: 'West Hub',
      type: 'Internal',
      typeColor: Colors.tertiaryContainer,
      typeBg: `${Colors.tertiaryContainer}20`,
    },
    {
      id: 3,
      itemName: 'Heavy Duty Lathe',
      quantity: 1,
      time: 'Yesterday',
      recipient: 'South Station',
      type: 'External',
      typeColor: Colors.primary,
      typeBg: '#ffede8',
    },
    {
      id: 4,
      itemName: 'Impact Drill v2',
      quantity: 12,
      time: '10:30 AM',
      recipient: 'North Warehouse',
      type: 'External',
      typeColor: Colors.primary,
      typeBg: '#ffede8',
    },
    {
      id: 5,
      itemName: 'Precision Saw',
      quantity: 5,
      time: '09:15 AM',
      recipient: 'West Hub',
      type: 'Internal',
      typeColor: Colors.tertiaryContainer,
      typeBg: `${Colors.tertiaryContainer}20`,
    },
    {
      id: 6,
      itemName: 'Heavy Duty Lathe',
      quantity: 1,
      time: 'Yesterday',
      recipient: 'South Station',
      type: 'External',
      typeColor: Colors.primary,
      typeBg: '#ffede8',
    },
  ];

  return (
    <ScreenWrapper scrollable={true}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View style={{ width: 24 }} />
          <Text style={styles.headerTitle}>Dispatch Records</Text>

          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => navigation.navigate('DispatchItem')}
          >
            <Icon name="add" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Date Range Card */}
        <View style={styles.dateRangeCard}>
          <Text style={styles.dateRangeLabel}>DATE RANGE</Text>
          <View style={styles.dateRangeContent}>
            <Text style={styles.dateRangeValue}>{dateRange}</Text>
            <Icon name="calendar-today" size={20} color={Colors.primaryContainer} />
          </View>
        </View>

        {/* Summary Strip */}
        <View style={styles.summaryStrip}>
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryLabel}>Total Dispatches Today:</Text>
            <Text style={styles.summaryValue}>{totalDispatches}</Text>
          </View>
          <Icon name="trending-up" size={20} color={Colors.secondary} />
        </View>

        {/* Timeline */}
        <View style={styles.timelineContainer}>
          {/* Vertical line */}
          <View style={styles.timelineLine} />

          {dispatchRecords.map((record) => (
            <View key={record.id} style={styles.timelineItem}>
              {/* Dot */}
              <View style={styles.timelineDot} />

              {/* Card */}
              <View style={styles.dispatchCard}>
                {/* Card Header */}
                <View style={styles.cardHeader}>
                  <View style={styles.itemInfo}>
                    <View style={styles.itemIconContainer}>
                      <Icon
                        name="local-shipping"
                        size={20}
                        color={Colors.primaryContainer}
                      />
                    </View>
                    <View>
                      <Text style={styles.itemName}>{record.itemName}</Text>
                      <Text style={styles.itemQuantity}>
                        Quantity: {record.quantity}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.itemTime}>{record.time}</Text>
                </View>

                {/* Divider */}
                <View style={styles.cardDivider} />

                {/* Card Footer */}
                <View style={styles.cardFooter}>
                  <View style={styles.recipientInfo}>
                    <Icon name="location-on" size={14} color={Colors.secondary} />
                    <Text style={styles.recipientText}>
                      {record.recipient}
                    </Text>
                  </View>
                  <View style={[styles.typeBadge, { backgroundColor: record.typeBg }]}>
                    <Text style={[styles.typeText, { color: record.typeColor }]}>
                      {record.type}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Load More */}
        <TouchableOpacity
          style={styles.loadMoreButton}
          onPress={() => console.log('Load more')}
          activeOpacity={0.7}
        >
          <Text style={styles.loadMoreText}>Load Previous Records</Text>
        </TouchableOpacity>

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
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    height: 56,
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
  filterButton: {
    padding: Spacing.xs,
  },

  // ── Content ───────────────────────────────────────────────────────────────
  contentContainer: {
    flex: 1,
    paddingTop: Spacing.base,
    gap: Spacing.base,
    paddingBottom: 40
  },

  // ── Date Range Card ───────────────────────────────────────────────────────
  dateRangeCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 12,
    padding: Spacing.md,
  },
  dateRangeLabel: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    letterSpacing: 0.6,
    marginBottom: Spacing.xs,
  },
  dateRangeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateRangeValue: {
    ...Typography.numericData,
    fontSize: 15,
    color: Colors.onSurface,
  },

  // ── Summary Strip ─────────────────────────────────────────────────────────
  summaryStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  summaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
  },
  summaryLabel: {
    ...Typography.bodyMd,
    color: Colors.secondary,
  },
  summaryValue: {
    ...Typography.h2,
    color: Colors.primaryContainer,
  },

  // ── Timeline ──────────────────────────────────────────────────────────────
  timelineContainer: {
    position: 'relative',
    gap: Spacing.md,
  },
  timelineLine: {
    position: 'absolute',
    left: 23,
    top: 8,
    bottom: 8,
    width: 2,
    backgroundColor: Colors.neutral200,
    borderRadius: 1,
  },
  timelineItem: {
    position: 'relative',
    paddingLeft: 48,
  },
  timelineDot: {
    position: 'absolute',
    left: 16,
    top: 20,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.primaryContainer,
    borderWidth: 3,
    borderColor: Colors.white,
    zIndex: 10,
    // shadow so it pops over the line
    shadowColor: Colors.primaryContainer,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },

  // ── Dispatch Card ─────────────────────────────────────────────────────────
  dispatchCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 12,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  itemIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${Colors.primaryContainer}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemName: {
    ...Typography.h3,
    color: Colors.onSurface,
    fontSize: 15,
  },
  itemQuantity: {
    ...Typography.labelCaps,
    color: Colors.primaryContainer,
    fontSize: 10,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  itemTime: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  cardDivider: {
    height: 1,
    backgroundColor: Colors.neutral200,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  recipientText: {
    ...Typography.bodySm,
    color: Colors.secondary,
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: 999,
  },
  typeText: {
    ...Typography.labelCaps,
    fontSize: 10,
    letterSpacing: 0.4,
  },

  // ── Load More ─────────────────────────────────────────────────────────────
  loadMoreButton: {
    alignSelf: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 999,
  },
  loadMoreText: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    letterSpacing: 0.5,
  },

  // ── FAB ───────────────────────────────────────────────────────────────────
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

export default DispatchRecords;