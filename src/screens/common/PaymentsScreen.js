import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const Payments = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Cash', 'Bank'];

  const summaryCards = [
    {
      id: 1,
      title: 'Total In',
      value: '₹4,25,000',
      icon: 'north',
      iconColor: '#10b981',
    },
    {
      id: 2,
      title: 'Total Out',
      value: '₹1,80,000',
      icon: 'south',
      iconColor: '#ef4444',
    },
  ];

  const transactions = [
    {
      id: 1,
      title: 'Warehouse Rent',
      subtitle: 'Monthly warehouse lease',
      amount: '₹50,000',
      amountINR: null,
      type: 'OUT',
      typeColor: '#ef4444',
      typeBg: '#fee2e2',
      icon: 'payments',
      iconBg: Colors.primaryFixed,
      iconColor: Colors.primaryContainer,
    },
    {
      id: 2,
      title: 'Client: TechCorp',
      subtitle: 'Order #882 payment',
      amount: '$1,200',
      amountINR: '₹99,600',
      type: 'IN',
      typeColor: '#10b981',
      typeBg: '#d1fae5',
      icon: 'account-balance',
      iconBg: Colors.tertiaryFixed,
      iconColor: Colors.tertiaryContainer,
    },
    {
      id: 3,
      title: 'Utility Bills',
      subtitle: 'Electricity and Water',
      amount: '₹8,500',
      amountINR: null,
      type: 'OUT',
      typeColor: '#ef4444',
      typeBg: '#fee2e2',
      icon: 'payments',
      iconBg: Colors.primaryFixed,
      iconColor: Colors.primaryContainer,
    },
  ];

  // Bar chart data (normalised 0–1)
  const chartData = [
    { month: 'JAN', profit: 0.55, loss: 0.30 },
    { month: 'MAR', profit: 0.70, loss: 0.25 },
    { month: 'MAY', profit: 0.45, loss: 0.50 },
    { month: 'JUL', profit: 0.80, loss: 0.20 },
    { month: 'SEP', profit: 0.60, loss: 0.35 },
    { month: 'NOV', profit: 0.90, loss: 0.15 },
  ];
  const BAR_MAX_H = 80;

  return (
    <ScreenWrapper scrollable={true}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>

          <View style={{ width: 24 }} />

          <Text style={styles.headerTitle}>Payments</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddPaymentScreen')}
          >
            <Icon name="add" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Summary Cards */}
        <View style={styles.summaryGrid}>
          {summaryCards.map((card) => (
            <View key={card.id} style={styles.summaryCard}>
              {/* Accent bar */}
              <View style={[styles.summaryAccentBar, { backgroundColor: card.iconColor }]} />
              <View style={styles.summaryHeader}>
                <View style={[styles.summaryIconChip, { backgroundColor: `${card.iconColor}18` }]}>
                  <Icon name={card.icon} size={14} color={card.iconColor} />
                </View>
                <Text style={styles.summaryTitle}>{card.title}</Text>
              </View>
              <Text style={styles.summaryValue}>{card.value}</Text>
            </View>
          ))}
        </View>

        {/* Chart Card */}
        <View style={styles.chartCard}>
          <View style={styles.chartCardHeader}>
            <Text style={styles.chartTitle}>Profit / Loss Chart</Text>
            <View style={styles.chartLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: Colors.primaryContainer }]} />
                <Text style={styles.legendLabel}>Profit</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
                <Text style={styles.legendLabel}>Loss</Text>
              </View>
            </View>
          </View>

          {/* Grouped bar chart */}
          <View style={styles.chartContainer}>
            <View style={styles.barsRow}>
              {chartData.map((d) => (
                <View key={d.month} style={styles.barGroup}>
                  <View style={styles.barPair}>
                    {/* Profit bar */}
                    <View style={styles.barTrack}>
                      <View style={[
                        styles.barFill,
                        {
                          height: d.profit * BAR_MAX_H,
                          backgroundColor: Colors.primaryContainer,
                        },
                      ]} />
                    </View>
                    {/* Loss bar */}
                    <View style={styles.barTrack}>
                      <View style={[
                        styles.barFill,
                        {
                          height: d.loss * BAR_MAX_H,
                          backgroundColor: '#ef444450',
                        },
                      ]} />
                    </View>
                  </View>
                  <Text style={styles.barLabel}>{d.month}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterPill,
                selectedFilter === filter && styles.filterPillActive,
              ]}
              onPress={() => setSelectedFilter(filter)}
              activeOpacity={0.75}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.filterTextActive,
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Transaction List */}
        <View style={styles.transactionList}>
          {transactions.map((tx) => (
            <View key={tx.id} style={styles.transactionCard}>
              {/* Left */}
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIcon, { backgroundColor: tx.iconBg }]}>
                  <Icon name={tx.icon} size={20} color={tx.iconColor} />
                </View>
                <View style={styles.transactionMeta}>
                  <Text style={styles.transactionTitle}>{tx.title}</Text>
                  <Text style={styles.transactionSubtitle}>{tx.subtitle}</Text>
                </View>
              </View>

              {/* Right */}
              <View style={styles.transactionRight}>
                <Text style={[
                  styles.transactionAmount,
                  { color: tx.type === 'IN' ? '#10b981' : Colors.onSurface },
                ]}>
                  {tx.type === 'IN' ? '+' : '−'}{tx.amount}
                </Text>
                {tx.amountINR && (
                  <Text style={styles.transactionAmountSecondary}>{tx.amountINR}</Text>
                )}
                <View style={[styles.transactionTypeBadge, { backgroundColor: tx.typeBg }]}>
                  <Text style={[styles.transactionTypeText, { color: tx.typeColor }]}>
                    {tx.type}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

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
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    height: 56,
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.white,
    fontWeight: '600',
  },
  addButton: {
    padding: Spacing.xs,
  },

  // ── Content ───────────────────────────────────────────────────────────────
  contentContainer: {
    flex: 1,
    paddingTop: Spacing.base,
    gap: Spacing.md,
  },

  // ── Summary Cards ─────────────────────────────────────────────────────────
  summaryGrid: {
    flexDirection: 'row',
    gap: Spacing.gutter,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 14,
    padding: Spacing.md,
    overflow: 'hidden',
    position: 'relative',
    gap: Spacing.xs,
  },
  summaryAccentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  summaryIconChip: {
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryTitle: {
    ...Typography.labelCaps,
    color: Colors.onSurfaceVariant,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  summaryValue: {
    ...Typography.numericData,
    color: Colors.onSurface,
    fontSize: 20,
    letterSpacing: -0.3,
  },

  // ── Chart Card ────────────────────────────────────────────────────────────
  chartCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 14,
    padding: Spacing.md,
  },
  chartCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  chartTitle: {
    ...Typography.h3,
    color: Colors.onSurface,
  },
  chartLegend: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  legendLabel: {
    ...Typography.labelCaps,
    fontSize: 9,
    color: Colors.secondary,
    letterSpacing: 0.4,
  },
  chartContainer: {
    paddingTop: Spacing.xs,
  },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  barGroup: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  barPair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    height: 80,
  },
  barTrack: {
    width: 10,
    height: 80,
    backgroundColor: Colors.neutral200,
    borderRadius: 4,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 4,
  },
  barLabel: {
    ...Typography.labelCaps,
    fontSize: 8,
    color: Colors.secondary,
    letterSpacing: 0.4,
  },

  // ── Filter Pills ──────────────────────────────────────────────────────────
  filterScroll: {
    // height locked so selection doesn't shift layout
    height: 36,
  },
  filterContent: {
    gap: Spacing.base,
    alignItems: 'center',
  },
  filterPill: {
    paddingHorizontal: Spacing.md,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 999,
    minWidth: 64,
  },
  filterPillActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  filterText: {
    ...Typography.labelCaps,
    color: Colors.onSurfaceVariant,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  filterTextActive: {
    color: Colors.white,
  },

  // ── Transaction List ──────────────────────────────────────────────────────
  transactionList: {
    gap: Spacing.sm,
  },
  transactionCard: {
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  transactionIcon: {
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionMeta: {
    flex: 1,
    gap: 2,
  },
  transactionTitle: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  transactionSubtitle: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
  },
  transactionRight: {
    alignItems: 'flex-end',
    gap: 3,
  },
  transactionAmount: {
    ...Typography.bodyMd,
    fontWeight: '700',
  },
  transactionAmountSecondary: {
    ...Typography.bodySm,
    color: Colors.secondary,
  },
  transactionTypeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: 999,
  },
  transactionTypeText: {
    ...Typography.labelCaps,
    fontSize: 10,
    letterSpacing: 0.4,
  },
};

export default Payments;