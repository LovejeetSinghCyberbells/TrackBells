import React, { useState } from 'react';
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

const InventoryScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = [
    'All Categories',
    'Electronics',
    'Tools',
    'Machinery',
  ];

  const inventoryItems = [
    {
      id: 1,
      name: 'SmartWatch Gen 5',
      category: 'Electronics',
      sku: 'SW-4022',
      units: 74,
      status: 'In Stock',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      prices: ['$299 USD', '1,098 AED', '24,850 INR'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuS-bU8c4xsj_iBHGfHrspJXR2XHhcXe-ZOa-_CAFgqvEI8V63PqiQ4dBd9kc5QQwrdbNGe1j6HAQgLVhHtOnZufANKmZNINe5-uEbNMRCrMzhtz-_4wv16C9G3TOQfAmhc6s65xvKXACGmDDI7Lz4Lx00647nonXvZpsqwnJud45eVInm88BgDU1saZV_OCRs6chWYjhebUY8Eo1x-5A5fEdJKmsLFX2ic0wGpQjU29_65lA4iU52Up4quJ2N30lVytDHaZEqkRY',
    },
    {
      id: 2,
      name: 'Impact Drill v2',
      category: 'Tools',
      sku: 'HD-9901',
      units: 8,
      status: 'Low Stock',
      statusColor: Colors.primaryContainer,
      statusBg: '#ffe4e6',
      prices: ['$145 USD', '532 AED', '12,050 INR'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmL60VKMfK9sj-tzS8YTuHaRQFtmjOtOVt91FNMxDtQ01TmATlVzu9rsZfTvnzZcw7Zg119_7aRsJzCdm8P4OhG5omAt2NWyEr8Nnn9Ggo2d0EZCzSh9xw0Mcuj-N31bhG-UblVd8vZosscEpp4yEhjy3Qy-f4TH2VcLMLSltPo4uGxKFs648MxEs4Gl17wzcIGDayuTKV1IkCl0ZuHVijOBQTvHQDxGYT72kVyq0yw8dJ_rSXn6BP6Vb0Rmo73G_S8Xpncv3gb5c',
    },
    {
      id: 3,
      name: 'Hydraulic Lift Pump',
      category: 'Machinery',
      sku: 'LP-8822',
      units: 0,
      status: 'Out of Stock',
      statusColor: '#ef4444',
      statusBg: '#fee2e2',
      prices: ['$1,200 USD', '4,407 AED', '99,750 INR'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4I2de8Fague9mfQp0LsYkgj1fyeWx1hWxYFSlKBIls_DOZ7BXipVzhnT8j8JAEnHF1KSO59ZgHwbf0_3wE4qpWOKo6ZMCNJkvdKVX12ueUQNo_HoN77C7-U34faOpA7tUa-i5OKJRZBdaZ5HSf-rzXzSUs8hfnsXGH_3yT1zGNipEXG9qw9RyPCR8ABxfUo52TBEpRN3PvgjEiOiH0-aayiEiyff4SYwHNf5oK6ZNGeYgpF3WS_fTVuMYyhDi7Whi5Je_z5BZCEg',
    },
    {
      id: 4,
      name: 'Studio Monitor HP',
      category: 'Electronics',
      sku: 'AU-1011',
      units: 142,
      status: 'In Stock',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      prices: ['$189 USD', '694 AED', '15,700 INR'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuDykDxIIxwz0iYaEjV_DMufba70wLZFbGOrxtLkZOKYRz5OabZLQ8zqO0Wu1H0tIIjovKaoLLKQqXur60wPaCdc2Aid5WD4lwIKvtc5mPckKFFvUX_Lmp514R2R9nnlahGCrz0VL60FG7wpFFI59vDgHmT7fxfvRJGCoXBqXoBjwH78ut_0GwJb2XrfwJ-udNkNNScLDY-vODJbmPU3731IsqrHlMmQC50hr8Xca-ogIhGr47Uwjo0qZmjOn3qGBQSsdkYjbdNW4',
    },
  ];

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getUnitColor = (units) => {
    if (units === 0) return '#ef4444';
    if (units < 10) return Colors.primaryContainer;
    return Colors.primary;
  };

  const getUnitBgColor = (units) => {
    if (units === 0) return '#fee2e2';
    if (units < 10) return '#ffe4e6';
    return `${Colors.primary}20`;
  };

  return (
    <ScreenWrapper scrollable={true}>
      {/* Fixed Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View style={{ width: 24 }} />
          <Text style={styles.headerTitle}>Inventory</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddNewItemScreen')}>
            <Icon name="add" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contentContainer}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchWrapper}>
            <Icon name="search" size={20} color={Colors.secondary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search items, SKUs, locations..."
              placeholderTextColor={Colors.secondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Categories Scroll - No Layout Shift */}
        <View style={styles.categoriesWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContent}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonActive
                ]}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Inventory List */}
        <View style={styles.inventoryList}>
          {filteredItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.inventoryCard} onPress={() => navigation.navigate('ItemDetailsScreen')}>
              <View style={styles.cardImage}>
                <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
              </View>

              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemCategory}>
                      {item.category} • {item.sku}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: item.statusBg }]}>
                    <Text style={[styles.statusText, { color: item.statusColor }]}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.unitsContainer}>
                  <View style={[styles.unitsBadge, { backgroundColor: getUnitBgColor(item.units) }]}>
                    <Text style={[styles.unitsText, { color: getUnitColor(item.units) }]}>
                      {item.units} Units
                    </Text>
                  </View>
                </View>

                <View style={styles.pricesContainer}>
                  {item.prices.map((price, index) => (
                    <Text key={index} style={styles.priceText}>
                      {price}
                    </Text>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.marginMobile,
    height: 56,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.white,
    fontWeight: '600',
  },
  addButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Content Container
  contentContainer: {
    flex: 1,
  },

  // Search Bar Styles
  searchContainer: {
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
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
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 12,
    paddingVertical: 12,
    paddingLeft: 48,
    paddingRight: 16,
    ...Typography.bodyMd,
    color: Colors.onBackground,
  },

  // Categories Styles - Fixed to prevent layout shift
  categoriesWrapper: {
    marginTop: Spacing.sm,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.marginMobile,
    gap: Spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  categoryButtonActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  categoryText: {
    ...Typography.labelCaps,
    fontSize: 12,
    color: '#1A1A1A',
  },
  categoryTextActive: {
    color: Colors.white,
  },

  // Inventory List Styles
  inventoryList: {
    marginTop: Spacing.base,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  inventoryCard: {
    backgroundColor: Colors.white,
    padding: Spacing.gutter,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 20,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    flexDirection: 'row',
    gap: Spacing.gutter,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: Colors.neutral200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardInfo: {
    flex: 1,
  },
  itemName: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  itemCategory: {
    ...Typography.bodySm,
    color: Colors.secondary,
    textTransform: 'uppercase',
    fontSize: 10,
    letterSpacing: 0.5,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: Spacing.xs,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  unitsContainer: {
    marginTop: Spacing.xs,
  },
  unitsBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  unitsText: {
    ...Typography.numericData,
    fontSize: 12,
  },
  pricesContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  priceText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.secondary,
  },
};

export default InventoryScreen;