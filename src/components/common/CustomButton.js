import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';

export const CustomButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary', // 'primary' | 'secondary' | 'outline'
  fullWidth = true,
}) => {
  const getContainerStyle = () => {
    switch (variant) {
      case 'secondary':
        return { backgroundColor: Colors.secondaryContainer };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: Colors.primaryContainer,
        };
      default:
        return { backgroundColor: Colors.primaryContainer };
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'secondary':
        return Colors.onSecondaryContainer;
      case 'outline':
        return Colors.primaryContainer;
      default:
        return Colors.white;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        {
          height: 54,
          borderRadius: 999,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          shadowColor: Colors.primaryContainer,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.25,
          shadowRadius: 8,
          elevation: 4,
          opacity: disabled ? 0.5 : 1,
          width: fullWidth ? '100%' : 'auto',
          paddingHorizontal: fullWidth ? 0 : 24,
        },
        getContainerStyle(),
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <Text
          style={[
            Typography.bodyMd,
            {
              color: getTextColor(),
              fontWeight: '700',
              letterSpacing: 0.5,
            },
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};