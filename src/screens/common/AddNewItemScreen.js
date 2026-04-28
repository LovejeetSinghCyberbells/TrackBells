import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const AddNewItemScreen = ({ navigation }) => {
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [entryDate, setEntryDate] = useState('');
  const [quantity, setQuantity] = useState('');
  const [usdAmount, setUsdAmount] = useState('');
  const [aedAmount, setAedAmount] = useState('');
  const [inrAmount, setInrAmount] = useState('');
  const [description, setDescription] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const categories = ['Electronics', 'Furniture', 'Appliances', 'Home Decor'];

  const handleSave = () => {
    console.log('Save item:', {
      itemName,
      category,
      entryDate,
      quantity,
      prices: { USD: usdAmount, AED: aedAmount, INR: inrAmount },
      description,
    });
    // navigation.goBack();
  };

  const currencies = [
    { key: 'usd', label: 'USD', countryCode: 'USA', color: '#1e3a8a', value: usdAmount, setter: setUsdAmount },
    { key: 'aed', label: 'AED', countryCode: 'UAE', color: '#047857', value: aedAmount, setter: setAedAmount },
    { key: 'inr', label: 'INR', countryCode: 'IND', color: '#f97316', value: inrAmount, setter: setInrAmount },
  ];

  return (
    <ScreenWrapper scrollable={true}>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={20} color={Colors.primaryContainer} />
            <Text style={styles.backText}>BACK</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Add New Item</Text>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveText}>SAVE</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Body ───────────────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Photo Upload */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.photoUploadArea} activeOpacity={0.7}>
            <View style={styles.cameraIconContainer}>
              <Icon name="photo-camera" size={28} color={Colors.primary} />
            </View>
            <Text style={styles.photoTitle}>Add Photos </Text>
            <Text style={styles.photoSubtitle}>You can upload up to 3 photos</Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* ── Form ─────────────────────────────────────────────────────────── */}
        <View style={styles.formContainer}>

          {/* Item Name */}
          <View style={styles.formField}>
            <Text style={styles.label}>Item Name</Text>
            <TextInput
              style={[styles.input, focusedField === 'name' && styles.inputFocused]}
              placeholder="e.g. Samsung TV"
              placeholderTextColor={Colors.secondary}
              value={itemName}
              onChangeText={setItemName}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Category */}
          <View style={styles.formField}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryGrid}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryOption,
                    category === cat && styles.categoryOptionActive,
                  ]}
                  onPress={() => setCategory(cat)}
                  activeOpacity={0.75}
                >
                  <Text style={[
                    styles.categoryOptionText,
                    category === cat && styles.categoryOptionTextActive,
                  ]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Entry Date + Quantity */}
          <View style={styles.rowContainer}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Entry Date</Text>
              <TextInput
                style={[styles.input, focusedField === 'date' && styles.inputFocused]}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={Colors.secondary}
                value={entryDate}
                onChangeText={setEntryDate}
                onFocus={() => setFocusedField('date')}
                onBlur={() => setFocusedField(null)}
              />
            </View>

            <View style={styles.thirdField}>
              <Text style={styles.label}>Qty</Text>
              <TextInput
                style={[styles.input, styles.inputCenter, focusedField === 'qty' && styles.inputFocused]}
                placeholder="1"
                placeholderTextColor={Colors.secondary}
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
                onFocus={() => setFocusedField('qty')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Value / Amount */}
          <View style={styles.formField}>
            <Text style={styles.label}>Value / Amount</Text>
            <View style={styles.currencyCard}>
              {currencies.map((cur, idx) => (
                <View key={cur.key}>
                  <View style={styles.currencyRow}>
                    {/* Flag chip */}
                    <View style={[styles.flagChip, { backgroundColor: cur.color }]}>
                      <Text style={styles.flagText}>{cur.countryCode}</Text>
                    </View>
                    {/* Currency label */}
                    <Text style={styles.currencyLabel}>{cur.label}</Text>
                    {/* Amount input */}
                    <TextInput
                      style={[
                        styles.currencyInput,
                        focusedField === cur.key && styles.currencyInputFocused,
                      ]}
                      placeholder="0.00"
                      placeholderTextColor={Colors.secondary}
                      value={cur.value}
                      onChangeText={cur.setter}
                      keyboardType="numeric"
                      textAlign="right"
                      onFocus={() => setFocusedField(cur.key)}
                      onBlur={() => setFocusedField(null)}
                    />
                  </View>
                  {/* Row divider — skip after last item */}
                  {idx < currencies.length - 1 && (
                    <View style={styles.currencyDivider} />
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <View style={styles.formField}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.textArea, focusedField === 'desc' && styles.inputFocused]}
              placeholder="Add details about the item's condition, features, or notes..."
              placeholderTextColor={Colors.secondary}
              value={description}
              onChangeText={setDescription}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
              onFocus={() => setFocusedField('desc')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

        </View>
        {/* bottom padding so content clears the sticky button */}
        <View style={{ height: 96 }} />
      </View>

      {/* ── Sticky Save Button ─────────────────────────────────────────────── */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity
          style={styles.saveItemButton}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Icon name="check" size={18} color={Colors.white} style={{ marginRight: 8 }} />
          <Text style={styles.saveItemText}>Save Item</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
};

const styles = {
  // ── Header ────────────────────────────────────────────────────────────────
  headerContainer: {
    backgroundColor: '#1a1a1a',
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backText: {
    ...Typography.bodySm,
    fontWeight: 'bold',
    color: Colors.primaryContainer,
    letterSpacing: 0.5,
  },
  headerTitle: {
    ...Typography.bodySm,
    fontWeight: 'bold',
    color: Colors.white,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  saveButton: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xs,
  },
  saveText: {
    ...Typography.bodySm,
    fontWeight: 'bold',
    color: Colors.primaryContainer,
    letterSpacing: 0.5,
  },

  // ── Content ───────────────────────────────────────────────────────────────
  contentContainer: {
    flex: 1,
  },

  // ── Photo Upload ──────────────────────────────────────────────────────────
  section: {
    marginTop: Spacing.base,
  },
  photoUploadArea: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.outlineVariant,
    borderRadius: 12,
    paddingVertical: Spacing.xl ?? 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    gap: Spacing.xs,
  },
  cameraIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: `${Colors.primary}12`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  photoTitle: {
    ...Typography.h3,
    color: Colors.onSurface,
  },
  photoSubtitle: {
    ...Typography.bodySm,
    color: Colors.secondary,
  },

  // ── Divider ───────────────────────────────────────────────────────────────
  divider: {
    height: 1,
    backgroundColor: Colors.neutral200,
    marginVertical: Spacing.base,
  },

  // ── Form ──────────────────────────────────────────────────────────────────
  formContainer: {
    gap: Spacing.md,
  },
  formField: {
    gap: Spacing.xs,
  },
  label: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
  },
  inputCenter: {
    textAlign: 'center',
  },
  inputFocused: {
    borderColor: Colors.primaryContainer,
    borderWidth: 1.5,
  },

  // ── Category grid ─────────────────────────────────────────────────────────
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    backgroundColor: Colors.white,
  },
  categoryOptionActive: {
    backgroundColor: Colors.primaryContainer,
    borderColor: Colors.primaryContainer,
  },
  categoryOptionText: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  categoryOptionTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },

  // ── Row fields ────────────────────────────────────────────────────────────
  rowContainer: {
    flexDirection: 'row',
    gap: Spacing.gutter,
    alignItems: 'flex-start',
  },
  halfField: {
    flex: 1,
    gap: Spacing.xs,
  },
  thirdField: {
    width: '30%',
    gap: Spacing.xs,
  },

  // ── Currency card ─────────────────────────────────────────────────────────
  currencyCard: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  currencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
  },
  currencyDivider: {
    height: 1,
    backgroundColor: Colors.neutral200,
    marginHorizontal: Spacing.md,
  },
  flagChip: {
    width: 32,
    height: 20,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagText: {
    fontSize: 7,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 0.3,
  },
  currencyLabel: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.onSurface,
    width: 44,
  },
  currencyInput: {
    flex: 1,
    ...Typography.numericData,
    fontSize: 16,
    color: Colors.onSurface,
    padding: 0,
    textAlign: 'right',
  },
  currencyInputFocused: {
    color: Colors.primaryContainer,
  },

  // ── Description ───────────────────────────────────────────────────────────
  textArea: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
    height: 108,
    textAlignVertical: 'top',
  },

  // ── Sticky Save Button ────────────────────────────────────────────────────
  bottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.marginMobile,
    paddingVertical: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 28 : Spacing.sm,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
  },
  saveItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryContainer,
    paddingVertical: Spacing.gutter,
    borderRadius: 999,
  },
  saveItemText: {
    ...Typography.bodySm,
    fontWeight: 'bold',
    color: Colors.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
};

export default AddNewItemScreen;