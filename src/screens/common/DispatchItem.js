import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const DispatchItem = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quantity, setQuantity] = useState('12');
  const [dispatchDate, setDispatchDate] = useState('2024-05-24');
  const [recipient, setRecipient] = useState('');
  const [remarks, setRemarks] = useState('');
  const [dispatchMethod, setDispatchMethod] = useState('External Delivery');
  const [focusedField, setFocusedField] = useState(null);

  const selectedItem = {
    name: 'Industrial Power Drill v2',
    sku: 'DRILL-2024-XL',
    stock: 48,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnrogq_fyIfeDVQPSvYupEloVP803buZ3N44j9GCQicOoLyCzLZW7xVRkB-9uHcKwy8BAZ2qC9R7CrzW4jMYrKuL0-thnh_X9GSPESH2GYnvr6Dy4KtyDiCWuinMBj5PYxHExDfHVQIGhdNxe6N5iZWpznjXm9oD-vH42AGe0qdkYoeBKYdmzY3E4BlFRx3awZRunhlGvB20ebGuaAFopUnwG1dLH1bDru8RgeZwUd80M-w2yCtnOiU9oh8WZmFv0VLKoq-HDrLwM',
  };

  const remainingStock = Math.max(selectedItem.stock - (parseInt(quantity) || 0), 0);
  const remainingPct = remainingStock / selectedItem.stock;

  const handleQuantityChange = (value) => {
    let n = parseInt(value) || 0;
    if (n < 0) n = 0;
    if (n > selectedItem.stock) n = selectedItem.stock;
    setQuantity(n.toString());
  };

  const increment = () => {
    const n = parseInt(quantity) + 1;
    if (n <= selectedItem.stock) setQuantity(n.toString());
  };

  const decrement = () => {
    const n = parseInt(quantity) - 1;
    if (n >= 0) setQuantity(n.toString());
  };

  const handleConfirmDispatch = () => {
    console.log('Dispatch confirmed:', {
      item: selectedItem,
      quantity,
      dispatchDate,
      recipient,
      dispatchMethod,
      remarks,
    });
  };

  const dispatchMethods = ['Internal Transfer', 'External Delivery'];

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
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Dispatch Item</Text>

          <View style={styles.headerSpacer} />
        </View>
      </View>

      {/* ── Scrollable Body ────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* ── Search Item ──────────────────────────────────────────────────── */}
        <View style={styles.formField}>
          <Text style={styles.label}>Search Item</Text>
          <View style={styles.searchWrapper}>
            <Icon
              name="inventory-2"
              size={18}
              color={Colors.primaryContainer}
              style={styles.searchIcon}
            />
            <TextInput
              style={[styles.input, styles.inputPaddedLeft, focusedField === 'search' && styles.inputFocused]}
              placeholder="Search item to dispatch..."
              placeholderTextColor={Colors.secondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => setFocusedField('search')}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>

        {/* ── Selected Item Card ────────────────────────────────────────────── */}
        <View style={styles.selectedItemCard}>
          <View style={styles.itemImageContainer}>
            <Image
              source={{ uri: selectedItem.image }}
              style={styles.itemImage}
              resizeMode="cover"
            />
          </View>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{selectedItem.name}</Text>
            <Text style={styles.itemSku}>SKU: {selectedItem.sku}</Text>
            <View style={styles.stockRow}>
              <View style={styles.stockBadge}>
                <Text style={styles.stockValue}>{selectedItem.stock}</Text>
                <Text style={styles.stockLabel}> units in stock</Text>
              </View>
            </View>
          </View>
          <Icon name="check-circle" size={20} color={Colors.primaryContainer} />
        </View>

        {/* ── Divider ───────────────────────────────────────────────────────── */}
        <View style={styles.divider} />

        {/* ── Dispatch Quantity ─────────────────────────────────────────────── */}
        <View style={styles.formField}>
          <Text style={styles.label}>Dispatch Quantity</Text>
          <View style={styles.quantitySelector}>
            <TouchableOpacity style={styles.quantityButton} onPress={decrement} activeOpacity={0.7}>
              <Icon name="remove" size={20} color={Colors.primaryContainer} />
            </TouchableOpacity>
            <TextInput
              style={styles.quantityInput}
              value={quantity}
              onChangeText={handleQuantityChange}
              keyboardType="numeric"
              textAlign="center"
              onFocus={() => setFocusedField('qty')}
              onBlur={() => setFocusedField(null)}
            />
            <TouchableOpacity style={styles.quantityButton} onPress={increment} activeOpacity={0.7}>
              <Icon name="add" size={20} color={Colors.primaryContainer} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Date & Recipient row ──────────────────────────────────────────── */}
        <View style={styles.rowContainer}>
          <View style={[styles.formField, { flex: 1 }]}>
            <Text style={styles.label}>Dispatch Date</Text>
            <TextInput
              style={[styles.input, focusedField === 'date' && styles.inputFocused]}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={Colors.secondary}
              value={dispatchDate}
              onChangeText={setDispatchDate}
              onFocus={() => setFocusedField('date')}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>

        <View style={styles.formField}>
          <Text style={styles.label}>Recipient / Destination</Text>
          <TextInput
            style={[styles.input, focusedField === 'recipient' && styles.inputFocused]}
            placeholder="Enter warehouse or client name"
            placeholderTextColor={Colors.secondary}
            value={recipient}
            onChangeText={setRecipient}
            onFocus={() => setFocusedField('recipient')}
            onBlur={() => setFocusedField(null)}
          />
        </View>

        {/* ── Dispatch Method Toggle ────────────────────────────────────────── */}
        <View style={styles.formField}>
          <Text style={styles.label}>Dispatch Method</Text>
          <View style={styles.methodToggle}>
            {dispatchMethods.map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.methodButton,
                  dispatchMethod === method && styles.methodButtonActive,
                ]}
                onPress={() => setDispatchMethod(method)}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.methodText,
                  dispatchMethod === method && styles.methodTextActive,
                ]}>
                  {method}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Remarks ───────────────────────────────────────────────────────── */}
        <View style={styles.formField}>
          <Text style={styles.label}>Remarks / Notes</Text>
          <TextInput
            style={[styles.textArea, focusedField === 'remarks' && styles.inputFocused]}
            placeholder="Additional instructions..."
            placeholderTextColor={Colors.secondary}
            value={remarks}
            onChangeText={setRemarks}
            multiline={true}
            numberOfLines={3}
            textAlignVertical="top"
            onFocus={() => setFocusedField('remarks')}
            onBlur={() => setFocusedField(null)}
          />
        </View>

        {/* ── Summary Card ──────────────────────────────────────────────────── */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Dispatching</Text>
            <Text style={styles.summaryDispatch}>{quantity} units</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Remaining After Dispatch</Text>
            <Text style={[
              styles.summaryValue,
              remainingStock < 10 && { color: Colors.error },
            ]}>
              {remainingStock} units
            </Text>
          </View>
          {/* Progress bar */}
          <View style={styles.progressTrack}>
            <View style={[
              styles.progressFill,
              {
                width: `${remainingPct * 100}%`,
                backgroundColor: remainingPct < 0.2
                  ? Colors.error
                  : remainingPct < 0.4
                    ? Colors.primaryContainer
                    : '#10b981',
              },
            ]} />
          </View>
          <Text style={styles.progressLabel}>
            {Math.round(remainingPct * 100)}% stock remaining
          </Text>
        </View>

        {/* Bottom spacer */}
        <View style={{ height: 90 }} />
      </View>

      {/* ── Sticky Footer ──────────────────────────────────────────────────── */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirmDispatch}
          activeOpacity={0.85}
        >
          <Icon name="local-shipping" size={18} color={Colors.white} style={{ marginRight: 8 }} />
          <Text style={styles.confirmButtonText}>Confirm Dispatch</Text>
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
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.primaryContainer,
  },
  headerTitle: {
    ...Typography.h3,
    fontWeight: 'bold',
    color: Colors.white,
  },
  headerSpacer: {
    width: 60,
  },

  // ── Content ───────────────────────────────────────────────────────────────
  contentContainer: {
    flex: 1,
    paddingTop: Spacing.base,
    gap: Spacing.md,
  },

  // ── Labels & shared field wrapper ─────────────────────────────────────────
  formField: {
    gap: Spacing.xs,
  },
  label: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },

  // ── Inputs ────────────────────────────────────────────────────────────────
  searchWrapper: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: 14,
    top: 13,
    zIndex: 1,
  },
  input: {
    height: 48,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
  },
  inputPaddedLeft: {
    paddingLeft: 42,
  },
  inputFocused: {
    borderColor: Colors.primaryContainer,
    borderWidth: 1.5,
  },

  // ── Selected Item Card ────────────────────────────────────────────────────
  selectedItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  itemImageContainer: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: Colors.neutral200,
    overflow: 'hidden',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  itemInfo: {
    flex: 1,
    gap: 3,
  },
  itemName: {
    ...Typography.h3,
    color: Colors.onSurface,
    fontSize: 15,
  },
  itemSku: {
    ...Typography.bodySm,
    color: Colors.onSecondaryContainer,
    textTransform: 'uppercase',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  stockRow: {
    marginTop: 3,
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  stockValue: {
    ...Typography.numericData,
    fontSize: 13,
    color: Colors.primaryContainer,
  },
  stockLabel: {
    ...Typography.bodySm,
    color: Colors.secondary,
    fontSize: 12,
  },

  // ── Divider ───────────────────────────────────────────────────────────────
  divider: {
    height: 1,
    backgroundColor: Colors.neutral200,
  },

  // ── Quantity Selector ─────────────────────────────────────────────────────
  rowContainer: {
    flexDirection: 'row',
    gap: Spacing.gutter,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    overflow: 'hidden',
    height: 52,
    backgroundColor: Colors.white,
  },
  quantityButton: {
    width: 52,
    height: '100%',
    backgroundColor: `${Colors.primaryContainer}10`,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderLeftWidth: 1,
    borderColor: Colors.neutral200,
  },
  quantityInput: {
    flex: 1,
    height: '100%',
    ...Typography.numericData,
    fontSize: 20,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
    textAlign: 'center',
  },

  // ── Method Toggle ─────────────────────────────────────────────────────────
  methodToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral200,
    padding: 3,
    borderRadius: 999,
  },
  methodButton: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 999,
  },
  methodButtonActive: {
    backgroundColor: Colors.primaryContainer,
  },
  methodText: {
    ...Typography.bodySm,
    fontWeight: '600',
    color: Colors.onSecondaryContainer,
  },
  methodTextActive: {
    color: Colors.white,
    fontWeight: '700',
  },

  // ── Text Area ─────────────────────────────────────────────────────────────
  textArea: {
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
    height: 96,
    textAlignVertical: 'top',
  },

  // ── Summary Card ──────────────────────────────────────────────────────────
  summaryCard: {
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    gap: Spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: Colors.neutral200,
  },
  summaryLabel: {
    ...Typography.bodySm,
    color: Colors.secondary,
    fontWeight: '500',
  },
  summaryDispatch: {
    ...Typography.numericData,
    fontSize: 15,
    color: Colors.onBackground,
  },
  summaryValue: {
    ...Typography.numericData,
    fontSize: 15,
    color: '#10b981',
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.neutral200,
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  progressLabel: {
    ...Typography.labelCaps,
    fontSize: 9,
    color: Colors.secondary,
    letterSpacing: 0.5,
    textAlign: 'right',
  },

  // ── Sticky Footer ─────────────────────────────────────────────────────────
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
    paddingHorizontal: Spacing.marginMobile,
    paddingTop: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? 28 : Spacing.sm,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryContainer,
    paddingVertical: Spacing.gutter,
    borderRadius: 999,
    marginBottom: Spacing.xs,
  },
  confirmButtonText: {
    ...Typography.bodyMd,
    fontWeight: 'bold',
    color: Colors.white,
    letterSpacing: 0.3,
  },

};

export default DispatchItem;