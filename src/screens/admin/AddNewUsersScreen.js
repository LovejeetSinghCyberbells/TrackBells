import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
  Switch,
  Alert,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const AddNewUser = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('Admin');
  const [selectedBranch, setSelectedBranch] = useState('Central Warehouse - Sector 4');
  const [accountStatus, setAccountStatus] = useState(true);
  const [focusedField, setFocusedField] = useState(null);

  const branches = [
    'Central Warehouse - Sector 4',
    'Regional Hub - West',
    'Local Dispatch - Zone A',
  ];

  const roles = ['Staff', 'Admin'];

  const handleCreateUser = () => {
    if (!fullName || !email || !phoneNumber || !password) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    console.log('User created:', {
      fullName, email, phoneNumber, password,
      role: selectedRole, branch: selectedBranch, accountStatus,
    });
    Alert.alert('Success', 'User created successfully', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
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

          <Text style={styles.headerTitle}>Add New User</Text>

          <View style={styles.headerSpacer} />
        </View>
      </View>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <View style={styles.contentContainer}>

        {/* Avatar Upload */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarWrapper}>
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAT7uHaBp6sJc6o1Lp1f35Aw0fl9c8THXcmfsPzgnhRdqc9A5x1A0_JS82NCogYkqZwklDk2_D7UVTa0xXGBMf8OjCK45XCkuhUn3awiQbjYvx89Xeoykp5H8TpAT3JIumDWeRovvMRMLbWkdvPBvSposwqtebcCWMaRkb-p4AnYfG6Lg4TK3NdCBHN1411I7fvC39V8lWDQ1KDRRsKAq0M-ko2RhP22ILcl9KRxtL5WSRjKgzlCqcU8grz58dXG3gjlsNUArcJwY8' }}
                style={styles.avatarImage}
              />
              <View style={styles.cameraOverlay}>
                <Icon name="photo-camera" size={24} color={Colors.primaryContainer} />
              </View>
            </View>
            <TouchableOpacity style={styles.addIconContainer}>
              <Icon name="add" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>
          <Text style={styles.uploadText}>Upload Photo</Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>

          {/* Full Name */}
          <View style={styles.formField}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={[styles.input, focusedField === 'name' && styles.inputFocused]}
              placeholder="e.g. Rahul Sharma"
              placeholderTextColor={Colors.secondary}
              value={fullName}
              onChangeText={setFullName}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Email */}
          <View style={styles.formField}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[styles.input, focusedField === 'email' && styles.inputFocused]}
              placeholder="rahul@company.com"
              placeholderTextColor={Colors.secondary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          {/* Phone */}
          <View style={styles.formField}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={[
              styles.phoneContainer,
              focusedField === 'phone' && styles.inputFocused,
            ]}>
              <View style={styles.countryCodeChip}>
                <Text style={styles.countryCode}>+91</Text>
              </View>
              <View style={styles.phoneDivider} />
              <TextInput
                style={styles.phoneInput}
                placeholder="98765 43210"
                placeholderTextColor={Colors.secondary}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Passwords */}
          <View style={styles.passwordRow}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={[styles.input, focusedField === 'pwd' && styles.inputFocused]}
                placeholder="••••••••"
                placeholderTextColor={Colors.secondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                onFocus={() => setFocusedField('pwd')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
            <View style={styles.halfField}>
              <Text style={styles.label}>Confirm</Text>
              <TextInput
                style={[styles.input, focusedField === 'cpwd' && styles.inputFocused]}
                placeholder="••••••••"
                placeholderTextColor={Colors.secondary}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                onFocus={() => setFocusedField('cpwd')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Role Toggle */}
          <View style={styles.formField}>
            <Text style={styles.label}>Assign Role</Text>
            <View style={styles.roleToggle}>
              {roles.map((role) => (
                <TouchableOpacity
                  key={role}
                  style={[
                    styles.roleButton,
                    selectedRole === role && styles.roleButtonActive,
                  ]}
                  onPress={() => setSelectedRole(role)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.roleText,
                    selectedRole === role && styles.roleTextActive,
                  ]}>
                    {role}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Branch Selector */}
          <View style={styles.formField}>
            <Text style={styles.label}>Branch / Godown</Text>
            <View style={styles.branchList}>
              {branches.map((branch) => (
                <TouchableOpacity
                  key={branch}
                  style={[
                    styles.branchOption,
                    selectedBranch === branch && styles.branchOptionActive,
                  ]}
                  onPress={() => setSelectedBranch(branch)}
                  activeOpacity={0.75}
                >
                  <View style={[
                    styles.branchRadio,
                    selectedBranch === branch && styles.branchRadioActive,
                  ]}>
                    {selectedBranch === branch && (
                      <View style={styles.branchRadioDot} />
                    )}
                  </View>
                  <Text style={[
                    styles.branchText,
                    selectedBranch === branch && styles.branchTextActive,
                  ]}>
                    {branch}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Account Status */}
          <View style={styles.statusRow}>
            <View style={styles.statusInfo}>
              <Text style={styles.statusTitle}>Account Status</Text>
              <Text style={styles.statusSubtitle}>
                User can access system immediately
              </Text>
            </View>
            <Switch
              value={accountStatus}
              onValueChange={setAccountStatus}
              trackColor={{ false: Colors.neutral200, true: Colors.primaryContainer }}
              thumbColor={Colors.white}
            />
          </View>
        </View>

        {/* Create Button */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateUser}
          activeOpacity={0.85}
        >
          <Icon name="person-add" size={18} color={Colors.white} style={{ marginRight: 8 }} />
          <Text style={styles.createButtonText}>Create User</Text>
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

  // ── Avatar ────────────────────────────────────────────────────────────────
  avatarSection: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarWrapper: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: Colors.secondaryContainer,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.white,
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    opacity: 0.35,
  },
  cameraOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  addIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    backgroundColor: Colors.white,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  uploadText: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: Spacing.sm,
  },

  // ── Form Card ─────────────────────────────────────────────────────────────
  formCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: Spacing.gutter,
    borderWidth: 1,
    borderColor: Colors.neutral200,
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
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    ...Typography.bodyMd,
    color: Colors.onSurface,
    backgroundColor: Colors.white,
  },
  inputFocused: {
    borderColor: Colors.primaryContainer,
    borderWidth: 1.5,
  },

  // ── Phone ─────────────────────────────────────────────────────────────────
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 10,
    backgroundColor: Colors.white,
    overflow: 'hidden',
  },
  countryCodeChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    backgroundColor: Colors.neutral200,
  },
  countryCode: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.onSurface,
  },
  phoneDivider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.neutral200,
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },

  // ── Passwords ─────────────────────────────────────────────────────────────
  passwordRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfField: {
    flex: 1,
    gap: Spacing.xs,
  },

  // ── Role Toggle ───────────────────────────────────────────────────────────
  roleToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral200,
    padding: 3,
    borderRadius: 999,
    gap: 3,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 999,
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: Colors.primaryContainer,
  },
  roleText: {
    ...Typography.bodySm,
    fontWeight: '600',
    color: Colors.onSecondaryContainer,
  },
  roleTextActive: {
    color: Colors.white,
    fontWeight: '700',
  },

  // ── Branch Selector ───────────────────────────────────────────────────────
  branchList: {
    gap: Spacing.sm,
  },
  branchOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    backgroundColor: Colors.white,
  },
  branchOptionActive: {
    backgroundColor: `${Colors.primaryContainer}10`,
    borderColor: Colors.primaryContainer,
  },
  branchRadio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.neutral200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  branchRadioActive: {
    borderColor: Colors.primaryContainer,
  },
  branchRadioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primaryContainer,
  },
  branchText: {
    ...Typography.bodyMd,
    color: Colors.onSurface,
    flex: 1,
  },
  branchTextActive: {
    color: Colors.primaryContainer,
    fontWeight: '600',
  },

  // ── Account Status ────────────────────────────────────────────────────────
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    marginTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral200,
  },
  statusInfo: {
    flex: 1,
    gap: 2,
  },
  statusTitle: {
    ...Typography.h3,
    color: Colors.onSurface,
    fontSize: 15,
  },
  statusSubtitle: {
    ...Typography.bodySm,
    color: Colors.secondary,
  },

  // ── Create Button ─────────────────────────────────────────────────────────
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 54,
    backgroundColor: Colors.primaryContainer,
    borderRadius: 999,
  },
  createButtonText: {
    ...Typography.h3,
    color: Colors.white,
    fontWeight: '700',
  },
};

export default AddNewUser;