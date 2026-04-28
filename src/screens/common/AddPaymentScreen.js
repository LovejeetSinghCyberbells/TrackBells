import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const AddPaymentScreen = ({ navigation }) => {
  const [paymentTitle, setPaymentTitle] = useState('');
  const [description, setDescription] = useState('');
  const [beneficiaryDetails, setBeneficiaryDetails] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [bankName, setBankName] = useState('');
  const [transactionType, setTransactionType] = useState('OUT');
  const [selectedDate] = useState('Oct 24, 2023');
  const [focusedField, setFocusedField] = useState(null);

  const currencies = ['USD', 'AED', 'INR'];
  const paymentMethods = ['Cash', 'Bank Transfer'];

  const handleSaveRecord = () => {
    console.log('Payment saved:', {
      paymentTitle,
      description,
      amount,
      currency: selectedCurrency,
      paymentMethod,
      bankName: paymentMethod === 'Bank Transfer' ? bankName : null,
      transactionType,
      date: selectedDate,
    });
    // navigation.goBack();
  };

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

          <Text style={styles.headerTitle}>Add Payment </Text>

          <View style={styles.headerSpacer} />
        </View>
      </View>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Form Card */}
        <View style={styles.formCard}>

          {/* Payment Title */}
          <View style={styles.formField}>
            <Text style={styles.label}>Payment Title</Text>
            <TextInput
              style={[styles.input, focusedField === 'title' && styles.inputFocused]}
              placeholder="e.g. Warehouse Rent"
              placeholderTextColor={Colors.secondary}
              value={paymentTitle}
              onChangeText={setPaymentTitle}
              onFocus={() => setFocusedField('title')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Description */}
          <View style={styles.formField}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.textArea, focusedField === 'desc' && styles.inputFocused]}
              placeholder="Add payment notes..."
              placeholderTextColor={Colors.secondary}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              onFocus={() => setFocusedField('desc')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Amount */}
          <View style={styles.formField}>
            <Text style={styles.label}>Amount</Text>
            <View style={styles.amountRow}>
              {/* Currency selector */}
              <View style={styles.currencySelector}>
                {currencies.map((cur) => (
                  <TouchableOpacity
                    key={cur}
                    style={[
                      styles.currencyOption,
                      selectedCurrency === cur && styles.currencyOptionActive,
                    ]}
                    onPress={() => setSelectedCurrency(cur)}
                    activeOpacity={0.8}
                  >
                    <Text style={[
                      styles.currencyOptionText,
                      selectedCurrency === cur && styles.currencyOptionTextActive,
                    ]}>
                      {cur}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Amount input */}
              <TextInput
                style={[
                  styles.amountInput,
                  focusedField === 'amount' && styles.inputFocused,
                ]}
                placeholder="0.00"
                placeholderTextColor={Colors.secondary}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                textAlign="right"
                onFocus={() => setFocusedField('amount')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Payment Method */}
          <View style={styles.formField}>
            <Text style={styles.label}>Enter Beneficiary Details</Text>
            <TextInput
              style={[styles.beneficiaryTextArea, focusedField === 'desc' && styles.inputFocused]}
              placeholder="Add Beneficiary Details...."
              placeholderTextColor={Colors.secondary}
              value={beneficiaryDetails}
              onChangeText={setBeneficiaryDetails}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              onFocus={() => setFocusedField('desc')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Date + Receipt row */}
          <View style={styles.rowContainer}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Date</Text>
              <TouchableOpacity style={styles.datePicker} activeOpacity={0.7}>
                <Icon name="calendar-today" size={18} color={Colors.secondary} />
                <Text style={styles.dateText}>{selectedDate}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Receipt</Text>
              <TouchableOpacity style={styles.receiptUpload} activeOpacity={0.7}>
                <Icon name="photo-camera" size={18} color={Colors.primaryContainer} />
                <Text style={styles.receiptText}>Upload</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Transaction Type */}
        <View style={styles.transactionSection}>
          <Text style={styles.transactionLabel}>Transaction Type</Text>
          <View style={styles.transactionGrid}>
            <TouchableOpacity
              style={[
                styles.transactionCard,
                transactionType === 'IN'
                  ? styles.transactionCardActiveIn
                  : styles.transactionCardInactive,
              ]}
              onPress={() => setTransactionType('IN')}
              activeOpacity={0.8}
            >
              <Icon
                name="arrow-downward"
                size={20}
                color={transactionType === 'IN' ? '#10b981' : Colors.secondary}
              />
              <Text style={[
                styles.transactionText,
                transactionType === 'IN' && styles.transactionInText,
              ]}>
                Money IN
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.transactionCard,
                transactionType === 'OUT'
                  ? styles.transactionCardActiveOut
                  : styles.transactionCardInactive,
              ]}
              onPress={() => setTransactionType('OUT')}
              activeOpacity={0.8}
            >
              <Icon
                name="arrow-upward"
                size={20}
                color={transactionType === 'OUT' ? Colors.error : Colors.secondary}
              />
              <Text style={[
                styles.transactionText,
                transactionType === 'OUT' && styles.transactionOutText,
              ]}>
                Money OUT
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Save Button */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSaveRecord}
            activeOpacity={0.85}
          >
            <Icon name="check" size={18} color={Colors.white} style={{ marginRight: 8 }} />
            <Text style={styles.saveButtonText}>Save Record</Text>
          </TouchableOpacity>
          <Text style={styles.confirmText}>
            Confirming will update your inventory ledger.
          </Text>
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
    fontWeight: '700',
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

  // ── Form Card ─────────────────────────────────────────────────────────────
  formCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    padding: Spacing.gutter,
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
    height: 48,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
  },
  textArea: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
    height: 88,
    textAlignVertical: 'top',
  },

  beneficiaryTextArea: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
    height: 130,
    textAlignVertical: 'top',
  },
  inputFocused: {
    borderColor: Colors.primaryContainer,
    borderWidth: 1.5,
  },

  // ── Amount ────────────────────────────────────────────────────────────────
  amountRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  currencySelector: {
    flexDirection: 'row',
    height: 48,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    overflow: 'hidden',
    width: '35%',
  },
  currencyOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  currencyOptionActive: {
    backgroundColor: Colors.primaryContainer,
  },
  currencyOptionText: {
    ...Typography.bodySm,
    fontWeight: '700',
    color: Colors.onSurface,
    fontSize: 11,
  },
  currencyOptionTextActive: {
    color: Colors.white,
  },
  amountInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    ...Typography.numericData,
    fontSize: 18,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
    textAlign: 'right',
  },

  // ── Payment Method ────────────────────────────────────────────────────────
  methodToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral200,
    padding: 3,
    borderRadius: 999,
    gap: 3,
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
  bankField: {
    marginTop: Spacing.sm,
    gap: Spacing.xs,
  },

  // ── Date + Receipt ────────────────────────────────────────────────────────
  rowContainer: {
    flexDirection: 'row',
    gap: Spacing.gutter,
  },
  halfField: {
    flex: 1,
    gap: Spacing.xs,
  },
  datePicker: {
    height: 48,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    gap: Spacing.xs,
    backgroundColor: Colors.white,
  },
  dateText: {
    ...Typography.bodySm,
    color: Colors.onSurface,
    flex: 1,
  },
  receiptUpload: {
    height: 48,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: `${Colors.primaryContainer}66`,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    backgroundColor: `${Colors.primaryContainer}0D`,
  },
  receiptText: {
    ...Typography.labelCaps,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primaryContainer,
  },

  // ── Transaction Type ──────────────────────────────────────────────────────
  transactionSection: {
    gap: Spacing.sm,
  },
  transactionLabel: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  transactionGrid: {
    flexDirection: 'row',
    gap: Spacing.gutter,
  },
  transactionCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  transactionCardActiveIn: {
    backgroundColor: '#d1fae5',
    borderColor: '#10b981',
  },
  transactionCardActiveOut: {
    backgroundColor: '#fee2e2',
    borderColor: Colors.error,
  },
  transactionCardInactive: {
    backgroundColor: Colors.white,
    borderColor: Colors.neutral200,
  },
  transactionText: {
    ...Typography.bodyMd,
    fontWeight: '600',
    color: Colors.secondary,
  },
  transactionInText: {
    color: '#10b981',
    fontWeight: '700',
  },
  transactionOutText: {
    color: Colors.error,
    fontWeight: '700',
  },

  // ── Action ────────────────────────────────────────────────────────────────
  actionSection: {
    gap: Spacing.sm,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryContainer,
    paddingVertical: Spacing.gutter,
    borderRadius: 999,
  },
  saveButtonText: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.3,
  },
  confirmText: {
    ...Typography.bodySm,
    color: Colors.secondary,
    textAlign: 'center',
  },
};

export default AddPaymentScreen;