import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  Platform,
} from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

const Users = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const users = [
    {
      id: 1,
      name: 'Marcus Aurelius',
      email: 'm.aurelius@logistics.com',
      role: 'ADMIN',
      status: 'ACTIVE',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzhqPxbFVJILIC3fJ53P4CJ_-8_wYmBUvUkRUH9dXjwFLMhCVaHevObgLjBviovjIgSbcwvzrPfy2n8x9FnIi8kFoAn2WFgYukT68zF_PIsthhV94ql-2UOuTnZqcU71Gfm0oJ5u4exvbDczuIEX6cLz0zISTPCQgIJqbV6SetyJasUA8bm0PXhobcT2dYj17dMDhS5nfnRARG7m6Ia4zQ6JocXexa2utHhzq1JS1ySlYIMjadxvL6mjiZLHGt8tzbM7UMHcepjmk',
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      email: 's.jenkins@logistics.com',
      role: 'STAFF',
      status: 'ACTIVE',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzi9dNqAtHzHn6xyKFLQ5aHdBXBal_unZxoZLgQB9pc-WPto5KTNO7cnpjS-HL6F3WUD7ujCgEggrMjJeC8Vz0yBlbijCSyHrvYiPQQqZsftR_sQM119HrWetwfgccAo1pcR28rdXVa_gtcISwBBComPRDnMbNHO26rUmquRdYLkwfWGGtgDdCYhjnxkTcCkdZasp92m1htWd4seFsa0uRvEsOj1yEofBT-RGiZXbbjmWYJzgN_Q1REETMIeFKmHRpp8ZmH5_7L1U',
    },
    {
      id: 3,
      name: 'David Chen',
      email: 'd.chen@logistics.com',
      role: 'STAFF',
      status: 'INACTIVE',
      statusColor: '#737373',
      statusBg: '#f5f5f5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5a9FrMf4H5TXTQ3kHqeLLt3bqW_idrDeL_qr1jXaqT-InjZ2SJKz_5FVxVeUmoVbmRoMCyr2Icca_O9-gzFn9Y4398DCN5yIcnOP0OipMkczH2ueoWW5VpDQHla-ZaevJS4W-eQvDMVU6K2pUKoDFgn7k7J79HJunMoeNxhTNXkwgDMkVrbe-epP8kkc19ee6HsusgzX6LSpsYsKCMbJFf1v7_ShvpiENJyADtnEAQ5rs1w78GBqUrJYQn_AzA-aAusz5nX4OcsY',
    },
    {
      id: 4,
      name: 'Elena Rodriguez',
      email: 'e.rodriguez@logistics.com',
      role: 'ADMIN',
      status: 'ACTIVE',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEuidclPl2_SuedeWuXMJVRGH_7cT6OkhBWEcV4vcl-5KviGyzooKu8OUbrFIL1jk9kYhD8ByUPE6ADv-1PPesrh4crPu5Dl_A4RoTekNEKStpqgH6iU8DG0AfmFyOkSvxW__nyZL3eT-1fb3xFFz3Fu898otA7DIe63wfIKeAuOH_ccAt3hFgLJMo_BoMZm7F6SbHomVi_AVFbHh3YDtu9OzBwBkcA4piMJ8IAIgMpV69JmyUor9KT71OLxeQ8_s_zyKG1e5W1B4',
    },
    {
      id: 5,
      name: 'Marcus Aurelius',
      email: 'm.aurelius@logistics.com',
      role: 'ADMIN',
      status: 'ACTIVE',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzhqPxbFVJILIC3fJ53P4CJ_-8_wYmBUvUkRUH9dXjwFLMhCVaHevObgLjBviovjIgSbcwvzrPfy2n8x9FnIi8kFoAn2WFgYukT68zF_PIsthhV94ql-2UOuTnZqcU71Gfm0oJ5u4exvbDczuIEX6cLz0zISTPCQgIJqbV6SetyJasUA8bm0PXhobcT2dYj17dMDhS5nfnRARG7m6Ia4zQ6JocXexa2utHhzq1JS1ySlYIMjadxvL6mjiZLHGt8tzbM7UMHcepjmk',
    },
    {
      id: 6,
      name: 'Sarah Jenkins',
      email: 's.jenkins@logistics.com',
      role: 'STAFF',
      status: 'ACTIVE',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzi9dNqAtHzHn6xyKFLQ5aHdBXBal_unZxoZLgQB9pc-WPto5KTNO7cnpjS-HL6F3WUD7ujCgEggrMjJeC8Vz0yBlbijCSyHrvYiPQQqZsftR_sQM119HrWetwfgccAo1pcR28rdXVa_gtcISwBBComPRDnMbNHO26rUmquRdYLkwfWGGtgDdCYhjnxkTcCkdZasp92m1htWd4seFsa0uRvEsOj1yEofBT-RGiZXbbjmWYJzgN_Q1REETMIeFKmHRpp8ZmH5_7L1U',
    },
    {
      id: 7,
      name: 'David Chen',
      email: 'd.chen@logistics.com',
      role: 'STAFF',
      status: 'INACTIVE',
      statusColor: '#737373',
      statusBg: '#f5f5f5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5a9FrMf4H5TXTQ3kHqeLLt3bqW_idrDeL_qr1jXaqT-InjZ2SJKz_5FVxVeUmoVbmRoMCyr2Icca_O9-gzFn9Y4398DCN5yIcnOP0OipMkczH2ueoWW5VpDQHla-ZaevJS4W-eQvDMVU6K2pUKoDFgn7k7J79HJunMoeNxhTNXkwgDMkVrbe-epP8kkc19ee6HsusgzX6LSpsYsKCMbJFf1v7_ShvpiENJyADtnEAQ5rs1w78GBqUrJYQn_AzA-aAusz5nX4OcsY',
    },
    {
      id: 8,
      name: 'Elena Rodriguez',
      email: 'e.rodriguez@logistics.com',
      role: 'ADMIN',
      status: 'ACTIVE',
      statusColor: '#10b981',
      statusBg: '#d1fae5',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEuidclPl2_SuedeWuXMJVRGH_7cT6OkhBWEcV4vcl-5KviGyzooKu8OUbrFIL1jk9kYhD8ByUPE6ADv-1PPesrh4crPu5Dl_A4RoTekNEKStpqgH6iU8DG0AfmFyOkSvxW__nyZL3eT-1fb3xFFz3Fu898otA7DIe63wfIKeAuOH_ccAt3hFgLJMo_BoMZm7F6SbHomVi_AVFbHh3YDtu9OzBwBkcA4piMJ8IAIgMpV69JmyUor9KT71OLxeQ8_s_zyKG1e5W1B4',
    },
  ];

  const filteredUsers = users.filter(
    u =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScreenWrapper scrollable={true}>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={styles.headerContainer}>
        <View style={styles.headerContent}>
          <View style={{width:24}} />
          <Text style={styles.headerTitle}>Users</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddNewUser')}>
            <Icon name="add" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contentContainer}>
        {/* Search */}
        <View style={styles.searchWrapper}>
          <Icon name="search" size={18} color={Colors.secondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, email or role..."
            placeholderTextColor={Colors.secondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>TOTAL USERS</Text>
            <Text style={styles.statValue}>1,284</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>ACTIVE NOW</Text>
            <Text style={[styles.statValue, { color: Colors.primaryContainer }]}>42</Text>
          </View>
        </View>

        {/* User list */}
        <View style={styles.userList}>
          {filteredUsers.map(user => (
            <View key={user.id} style={styles.userCard}>
              <View style={styles.avatarBorder}>
                <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
              </View>

              <View style={styles.userInfo}>
                <View style={styles.userHeader}>
                  <Text style={styles.userName} numberOfLines={1}>{user.name}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: user.statusBg }]}>
                    <View style={[styles.statusDot, { backgroundColor: user.statusColor }]} />
                    <Text style={[styles.statusText, { color: user.statusColor }]}>
                      {user.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.userEmail} numberOfLines={1}>{user.email}</Text>
                <View style={styles.roleBadge}>
                  <Text style={styles.roleText}>{user.role}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.moreButton}>
                <Icon name="more-vert" size={20} color={Colors.secondary} />
              </TouchableOpacity>
            </View>
          ))}
        </View> 
      </View>
    </ScreenWrapper>
  );
};

const styles = {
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
  headerTitle: {
    ...Typography.h3,
    color: Colors.white,
    fontWeight: '700',
  },
  contentContainer: {
    flex: 1,
    paddingTop: Spacing.base,
    gap: Spacing.md,
    paddingBottom:80
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 12,
    paddingLeft: 14,
    height: 48,
  },
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    paddingRight: 14,
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.gutter,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
    padding: Spacing.sm,
    gap: Spacing.xs,
  },
  statLabel: {
    ...Typography.labelCaps,
    color: Colors.secondary,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  statValue: {
    ...Typography.numericData,
    color: Colors.onSurface,
    fontSize: 20,
  },
  userList: { gap: Spacing.sm },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.gutter,
    backgroundColor: Colors.white,
    padding: Spacing.gutter,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral200,
  },
  avatarBorder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.primaryContainer,
  },
  userAvatar: { width: '100%', height: '100%' },
  userInfo: { flex: 1, gap: 3 },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userName: {
    ...Typography.bodyMd,
    fontWeight: '700',
    color: Colors.onSurface,
    flex: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginLeft: Spacing.xs,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  statusText: {
    ...Typography.labelCaps,
    fontSize: 9,
    letterSpacing: 0.4,
  },
  userEmail: {
    ...Typography.bodySm,
    color: Colors.secondary,
  },
  roleBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    backgroundColor: Colors.neutral200,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  roleText: {
    ...Typography.labelCaps,
    fontSize: 9,
    color: Colors.onSurfaceVariant,
  },
  moreButton: { padding: Spacing.xs },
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

export default Users;