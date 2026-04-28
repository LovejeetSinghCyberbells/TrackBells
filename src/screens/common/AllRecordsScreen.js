import React, { useState } from 'react';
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

const AllRecords = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('inventory');
  const [dateRange, setDateRange] = useState('Oct 01, 2023 - Oct 31, 2023');

  const records = [
    {
      id: 1,
      date: 'Oct 24',
      type: 'IN',
      typeColor: '#10b981',
      typeBg: '#d1fae5',
      title: 'Titanium Smartwatch Pro',
      quantity: 40,
      operator: 'Operator #09',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqXG9golymsV8DOkzGvEEEOZlECjtG3MWJBM4V5-lGlPvi0uqIkR39-aq4fQJ9s91CMYdbacMrv-JNpoL6gd0hC4F_yUmmrMWGt0s8OyALi21KsypIt85rj4rkwKc2kZijQH0EpvXOSkg07IEzy3MZCBPkxWA7HuxjltUcrQNvMC7jECvuBmnqZ8San8VrDb_0_10OwILK15j93utSUkcFI24FCnlwRYaqOLyyDcrKN8BEWhsy305b1ZABfECixiNuVjGT5ioBnA0',
    },
    {
      id: 2,
      date: 'Oct 23',
      type: 'OUT',
      typeColor: '#ef4444',
      typeBg: '#fee2e2',
      title: 'Acoustic Over-Ear Headphones',
      quantity: 12,
      operator: 'Operator #14',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDAoSrkdxY31-UXLp4hjkKwXpraKhGDcjVgakKULTmuRmcRdclwpB9OekcpSY_7P6rC5tH2wkeFr6UGSYzXnyd9-Rzov272t22u46nzqA3kO-h8Hep2QPjqlaPSJA5dejMc2lvcd02HSKs8LprJD24kqhW2v7Oci8-YkhPXxWBta8re0LFawEtXFEjVItXfXLvZByXQVFRZu0y8yXJihN9q_3AdEIxKOqizPsAxAONfVqO5psIElEhlHijFoAvIP1FPI9G4UFDwAY',
    },
    {
      id: 3,
      date: 'Oct 22',
      type: 'DISPATCH',
      typeColor: Colors.primaryContainer,
      typeBg: '#ffede8',
      title: 'SpeedRunner Elite Shoes',
      quantity: 85,
      operator: 'Operator #02',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9-PULpK0MHJvWp4QOIr4nTU7iGzJRFQf2J-NbYcgbN4GzoNAQ3Mut5FXlDJfDQBij8FqrDPjpVjYMfNid0KxordVO_bFAiexA6oGqiNPP3VPdiLmKzVR99fwFosRkM6uzpMVPvr18Q3z431JaqAgqqYFxr6nNVQxYgbpaUC99tN542_S1mH2ty7YqscDKFMaphxjTokCR7g-lvAvEtMxsCtXsMfJ1VTzpSpdM0ChHa1DEyZgBwN4CqRx9ZqiQz7M2yEbl9NWVzgQ',
    },
    {
      id: 4,
      date: 'Oct 21',
      type: 'IN',
      typeColor: '#10b981',
      typeBg: '#d1fae5',
      title: 'Vintage Instant Camera',
      quantity: 5,
      operator: 'Operator #09',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeBX17D4fBwjrT63GC4-AhgHLULCY3kLKgc6P8AKgSJd6RulJAU_EJzcKy87UtHhV__e1xQTfoMSnNeeR7wTHdTHX8GoUSRuvDEJ2uZsRJkKklerNqEfqe5aD1q8EWYsAZ0Q5nCyyRUdb7tEQzg89bfQl0t5zWs8kRqfl3sSBgJXtZ4U0YGRCVtFfcWJiFeG3rM3jmPuH8X9z3rM471tcWMhnfUNDHusXBu4h93qjN3WxBikgDjqDm0l2_fBQjD9xaMwGQLJB1bZc',
    },
  ];

  const handleMenuPress = () => {
    console.log('Menu pressed');
  };

  const handleCalendarPress = () => {
    console.log('Calendar pressed');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const getTypeBadgeStyle = (type) => {
    switch (type) {
      case 'IN':
        return {
          backgroundColor: '#d1fae5',
          color: '#10b981',
        };
      case 'OUT':
        return {
          backgroundColor: '#fee2e2',
          color: '#ef4444',
        };
      case 'DISPATCH':
        return {
          backgroundColor: '#ffede8',
          color: Colors.primaryContainer,
        };
      default:
        return {
          backgroundColor: Colors.surfaceContainerLow,
          color: Colors.primary,
        };
    }
  };

  return (
    <ScreenWrapper scrollable={true}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={handleMenuPress}>
              <Icon name="menu" size={24} color={Colors.white} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>All Records</Text>
          </View>
          <TouchableOpacity onPress={handleCalendarPress}>
            <Icon name="calendar-month" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contentContainer}>
        {/* Date Range Picker Section */}
        <View style={styles.dateRangeSection}>
          <View style={styles.dateRangePicker}>
            <Icon name="date-range" size={20} color="#a1a1aa" />
            <Text style={styles.dateRangeText}>{dateRange}</Text>
            <Icon name="expand-more" size={20} color="#a1a1aa" />
          </View>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'inventory' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('inventory')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'inventory' && styles.tabTextActive,
              ]}
            >
              Inventory
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'payments' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('payments')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'payments' && styles.tabTextActive,
              ]}
            >
              Payments
            </Text>
          </TouchableOpacity>
        </View>

        {/* Records List */}
        <View style={styles.recordsList}>
          {records.map((record) => (
            <View key={record.id} style={styles.recordCard}>
              <View style={styles.cardHeader}>
                <View style={styles.dateBadge}>
                  <Text style={styles.dateText}>{record.date}</Text>
                </View>
                <View
                  style={[
                    styles.typeBadge,
                    { backgroundColor: getTypeBadgeStyle(record.type).backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      styles.typeText,
                      { color: getTypeBadgeStyle(record.type).color },
                    ]}
                  >
                    {record.type}
                  </Text>
                </View>
              </View>

              <View style={styles.cardContent}>
                <View style={styles.productImageContainer}>
                  <Image
                    source={{ uri: record.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productTitle}>{record.title}</Text>
                  <View style={styles.productDetails}>
                    <Text style={styles.productQuantity}>x{record.quantity}</Text>
                    <Text style={styles.productOperator}>By: {record.operator}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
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
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    height: 64,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutter,
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.white,
  },
  
  // Content Container
  contentContainer: {
    flex: 1,
    paddingHorizontal: Spacing.marginMobile,
  },
  
  // Date Range Section
  dateRangeSection: {
    paddingVertical: Spacing.md,
  },
  dateRangePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 999,
    height: 48,
    paddingHorizontal: Spacing.marginMobile,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  dateRangeText: {
    ...Typography.bodySm,
    color: '#71717a',
    flex: 1,
    marginLeft: Spacing.sm,
  },
  
  // Tab Navigation
  tabContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tabButton: {
    flex: 1,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    paddingVertical: Spacing.sm,
    borderRadius: 999,
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  tabText: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    textAlign: 'center',
  },
  tabTextActive: {
    color: Colors.white,
  },
  
  // Records List
  recordsList: {
    gap: Spacing.gutter,
  },
  recordCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.gutter,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  dateBadge: {
    backgroundColor: Colors.surfaceContainerLow,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 999,
  },
  dateText: {
    ...Typography.labelCaps,
    color: Colors.primary,
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 999,
  },
  typeText: {
    ...Typography.labelCaps,
  },
  cardContent: {
    flexDirection: 'row',
    gap: Spacing.gutter,
    alignItems: 'center',
  },
  productImageContainer: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#f4f4f5',
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    ...Typography.h3,
    color: '#18181b',
  },
  productDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  productQuantity: {
    ...Typography.numericData,
    fontSize: 18,
    color: Colors.primary,
  },
  productOperator: {
    ...Typography.bodySm,
    color: Colors.secondary,
  },
  
  // Spacer
  spacer: {
    height: Spacing.lg,
  },
};

export default AllRecords;