import React from 'react';
import {
  View,
  Text,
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

const ItemDetailsScreen = ({ navigation, route }) => {
  const item = {
    id: 1,
    name: 'Impact Wrench XT-45',
    category: 'TOOLS & HARDWARE',
    status: 'IN STOCK',
    quantity: '142 Units',
    entryDate: '12/05/2023',
    sku: 'AU-1011',
    description:
      'Industrial-grade heavy duty cordless impact wrench. Features a brushless motor delivering up to 700 ft-lbs of fastening torque and 1000 ft-lbs of nut-busting torque. Ergonomic grip designed for extended warehouse usage.',
    prices: {
      USD: '$4,250.00',
      AED: '15,610.00',
      INR: '₹3,54,120.00',
    },
    stockTrend: '+12% vs last month',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9qGyhdsxYQj6O00CHU-dGWI2LYcR23ZpuGX7fzpeOl-dnB82bYGDpg3gOhinkhHl1_RxhM331FzNCEH_Jih3FcSG0mAyqGdgnc3j6hzcXYXuZgzvq8l0ps1UGpCrxpPrEzpYTZJrJndfxbF6rIiIN1JJ8Pa0FuSZR0ayz3S27H8Ox16UzQils7ApEfUT2Cfngn0MyeCMbgVU16X8bXkGhEK3saqVwUreN4DiOM_QLZ4DLwAj7TKpu0WBenh-klrltSkzMFDiPkj0',
  };

  const currencies = [
    { label: 'USD', countryCode: 'USA', color: '#002395', value: item.prices.USD },
    { label: 'AED', countryCode: 'UAE', color: '#00732F', value: item.prices.AED },
    { label: 'INR', countryCode: 'IND', color: '#FF9933', value: item.prices.INR },
  ];

  const metrics = [
    { label: 'QUANTITY', value: item.quantity, numeric: true },
    { label: 'ENTRY DATE', value: item.entryDate, numeric: false },
    { label: 'SKU', value: item.sku, numeric: false },
  ];

  // Simple bar-chart data (normalised 0–1)
  const chartData = [
    { month: 'JAN', h: 0.45 },
    { month: 'FEB', h: 0.60 },
    { month: 'MAR', h: 0.50 },
    { month: 'APR', h: 0.75 },
    { month: 'MAY', h: 0.90 },
  ];
  const CHART_MAX_H = 72;

  return (
    <ScreenWrapper scrollable={true}>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="chevron-left" size={24} color={Colors.primaryContainer} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle} numberOfLines={1}>
            Item Details
          </Text>

          <TouchableOpacity style={styles.menuButton}>
            <Icon name="more-vert" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Scrollable Content ─────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: item.image }}
              style={styles.productImage}
              resizeMode="cover"
            />
          </View>

          <View style={styles.productInfo}>
            <View style={styles.productHeader}>
              <View style={styles.productTitleContainer}>
                <Text style={styles.productName}>{item.name}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
              </View>
              <View style={styles.stockBadge}>
                <View style={styles.stockDot} />
                <Text style={styles.stockText}>{item.status}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Metrics Card */}
        <View style={styles.metricsCard}>
          {metrics.map((m, idx) => (
            <React.Fragment key={m.label}>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>{m.label}</Text>
                <Text style={m.numeric ? styles.metricValue : styles.metricDate}>
                  {m.value}
                </Text>
              </View>
              {idx < metrics.length - 1 && (
                <View style={styles.metricDivider} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* Valuation Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Valuation</Text>
          <View style={styles.valuationList}>
            {currencies.map((cur, idx) => (
              <View key={cur.label}>
                <View style={styles.valuationRow}>
                  <View style={styles.currencyInfo}>
                    <View style={[styles.flagIcon, { backgroundColor: cur.color }]}>
                      <Text style={styles.flagText}>{cur.countryCode}</Text>
                    </View>
                    <Text style={styles.currencyName}>{cur.label}</Text>
                  </View>
                  <Text style={styles.currencyValue}>{cur.value}</Text>
                </View>
                {idx < currencies.length - 1 && (
                  <View style={styles.rowDivider} />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Description Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Description</Text>
          <Text style={styles.descriptionText}>{item.description}</Text>
        </View>

        {/* Stock History Card */}
        <View style={styles.card}>
          <View style={styles.chartHeader}>
            <Text style={styles.cardTitle}>Stock History</Text>
            <View style={styles.trendBadge}>
              <Icon name="trending-up" size={12} color={Colors.primary} />
              <Text style={styles.chartTrend}>{item.stockTrend}</Text>
            </View>
          </View>

          {/* Bar chart */}
          <View style={styles.chartContainer}>
            <View style={styles.barsRow}>
              {chartData.map((d) => (
                <View key={d.month} style={styles.barColumn}>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        { height: d.h * CHART_MAX_H },
                        d.month === 'MAY' && styles.barFillAccent,
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{d.month}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Bottom spacer so content clears sticky footer */}
        <View style={{ height: 96 }} />
      </View>

      {/* ── Sticky Footer ──────────────────────────────────────────────────── */}
      <View style={styles.footerContainer}>
        <TouchableOpacity style={styles.editButton}>
          <Icon name="edit" size={16} color={Colors.white} style={{ marginRight: 6 }} />
          <Text style={styles.editButtonText}>Edit Item</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton}>
          <Icon name="delete-outline" size={16} color={Colors.error} style={{ marginRight: 6 }} />
          <Text style={styles.deleteButtonText}>Delete</Text>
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  backText: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.primaryContainer,
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.white,
    maxWidth: 200,
  },
  menuButton: {
    padding: Spacing.xs,
  },

  // ── Content ───────────────────────────────────────────────────────────────
  contentContainer: {
    flex: 1,
    paddingTop: Spacing.base,
    gap: Spacing.md,
  },

  // ── Hero Card ─────────────────────────────────────────────────────────────
  heroCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 14,
    padding: Spacing.md,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#F4F4F4',
    borderRadius: 10,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  productInfo: {
    gap: Spacing.sm,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  productTitleContainer: {
    flex: 1,
    gap: Spacing.xs,
  },
  productName: {
    ...Typography.h2,
    color: Colors.onBackground,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    backgroundColor: Colors.secondaryFixed,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  categoryText: {
    ...Typography.labelCaps,
    color: Colors.onSecondaryFixedVariant,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    backgroundColor: '#E8F5E9',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2E7D32',
  },
  stockText: {
    ...Typography.labelCaps,
    color: '#2E7D32',
    fontSize: 9,
    letterSpacing: 0.6,
  },

  // ── Metrics Card ──────────────────────────────────────────────────────────
  metricsCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 14,
    paddingVertical: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
    gap: Spacing.xs,
  },
  metricDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.neutral200,
  },
  metricLabel: {
    ...Typography.labelCaps,
    color: Colors.onSurfaceVariant,
    fontSize: 9,
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  metricValue: {
    ...Typography.numericData,
    color: Colors.onBackground,
    textAlign: 'center',
    fontSize: 16,
  },
  metricDate: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.onBackground,
    textAlign: 'center',
  },

  // ── Shared Card ───────────────────────────────────────────────────────────
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 14,
    padding: Spacing.md,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.onBackground,
    marginBottom: Spacing.md,
  },

  // ── Valuation ─────────────────────────────────────────────────────────────
  valuationList: {
    gap: 0,
  },
  valuationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.neutral200,
  },
  currencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  flagIcon: {
    width: 28,
    height: 18,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagText: {
    fontSize: 6,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 0.3,
  },
  currencyName: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.onBackground,
  },
  currencyValue: {
    ...Typography.numericData,
    fontSize: 15,
    color: Colors.onBackground,
  },

  // ── Description ───────────────────────────────────────────────────────────
  descriptionText: {
    ...Typography.bodySm,
    color: Colors.onSurfaceVariant,
    lineHeight: 22,
  },

  // ── Chart ─────────────────────────────────────────────────────────────────
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${Colors.primary}14`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  chartTrend: {
    ...Typography.labelCaps,
    color: Colors.primary,
    fontSize: 9,
    letterSpacing: 0.4,
  },
  chartContainer: {
    paddingTop: Spacing.xs,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  barTrack: {
    width: '100%',
    height: 72,
    backgroundColor: `${Colors.primaryContainer}18`,
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: `${Colors.primaryContainer}50`,
    borderRadius: 6,
  },
  barFillAccent: {
    backgroundColor: Colors.primaryContainer,
  },
  barLabel: {
    ...Typography.labelCaps,
    color: Colors.onSurfaceVariant,
    fontSize: 9,
    letterSpacing: 0.5,
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: Spacing.gutter,
    paddingHorizontal: Spacing.marginMobile,
    paddingVertical: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 28 : Spacing.sm,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryContainer,
    paddingVertical: Spacing.gutter,
    borderRadius: 999,
  },
  editButtonText: {
    ...Typography.labelCaps,
    fontWeight: 'bold',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.error,
    paddingVertical: Spacing.gutter,
    borderRadius: 999,
  },
  deleteButtonText: {
    ...Typography.labelCaps,
    fontWeight: 'bold',
    color: Colors.error,
    letterSpacing: 0.5,
  },
};

export default ItemDetailsScreen;