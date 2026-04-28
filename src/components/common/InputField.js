import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Icon from '@react-native-vector-icons/material-icons';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

export const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={{ marginBottom: Spacing.gutter }}>
      {/* Label */}
      <Text
        style={[
          Typography.labelCaps,
          {
            color: Colors.onSurfaceVariant,
            marginBottom: Spacing.xs,
            marginLeft: 2,
            letterSpacing: 0.6,
          },
        ]}
      >
        {label}
      </Text>

      {/* Input container */}
      <View style={{ position: 'relative' }}>
        {icon && (
          <Icon
            name={icon}
            size={18}
            color={isFocused ? Colors.primaryContainer : Colors.secondary}
            style={{
              position: 'absolute',
              left: 14,
              top: 15,
              zIndex: 1,
            }}
          />
        )}

        <TextInput
          style={{
            height: 48,
            paddingLeft: icon ? 44 : 14,
            paddingRight: isPassword ? 44 : 14,
            backgroundColor: Colors.white,
            borderWidth: isFocused ? 1.5 : 1,
            borderColor: error
              ? Colors.error
              : isFocused
              ? Colors.primaryContainer
              : Colors.neutral200,
            borderRadius: 10,
            ...Typography.bodyMd,
            color: Colors.onSurface,
          }}
          placeholder={placeholder}
          placeholderTextColor={Colors.secondary}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword && !isPasswordVisible}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={{
              position: 'absolute',
              right: 14,
              top: 14,
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon
              name={isPasswordVisible ? 'visibility-off' : 'visibility'}
              size={18}
              color={Colors.secondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Error */}
      {error && (
        <Text
          style={[
            Typography.bodySm,
            {
              color: Colors.error,
              marginTop: Spacing.xs,
              marginLeft: 2,
              fontSize: 12,
            },
          ]}
        >
          {error}
        </Text>
      )}
    </View>
  );
};