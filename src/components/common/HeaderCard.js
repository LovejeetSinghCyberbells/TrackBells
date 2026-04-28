import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

export const HeaderCard = ({ onPress }) => {
  return (
    <View
      style={{
        backgroundColor: Colors.black,
        borderRadius: 24,
        paddingVertical: Spacing.lg,
        paddingHorizontal: Spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.base,
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={{
          width: 64,
          height: 64,
          backgroundColor: Colors.primaryContainer,
          borderRadius: 16,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: Spacing.sm,
          shadowColor: Colors.primaryContainer,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.4,
          shadowRadius: 12,
          elevation: 6,
        }}
      >
        <Icon name="warehouse" size={32} color={Colors.white} />
      </TouchableOpacity>

      <Text style={[Typography.h1, { color: Colors.white, letterSpacing: -0.5 }]}>
        TrackBells
      </Text>

      <Text
        style={[
          Typography.bodySm,
          { color: Colors.secondary, marginTop: Spacing.xs },
        ]}
      >
        Warehouse Management System
      </Text>
    </View>
  );
};