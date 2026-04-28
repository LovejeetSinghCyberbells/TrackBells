import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { InputField } from '../common/InputField';
import { CustomButton } from '../common/CustomButton';
import { Colors } from '../../styles/colors';
import { Typography } from '../../styles/typography';
import { Spacing } from '../../styles/spacing';

export const LoginForm = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Use direct string comparison
      if (email === 'admin@gmail.com' && password === 'Admin@123') {
        
      } else if (email === 'user@gmail.com' && password === 'User@123') {
      } else {
        Alert.alert('Login Failed', 'Invalid credentials. Please try again.');
      }
    } catch (error) {
      Alert.alert('Login Failed', 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Forgot Password?',
      'Please contact your administrator to reset your password.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View
      style={{
        backgroundColor: Colors.surfaceContainerLowest,
        borderRadius: 32,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        padding: Spacing.gutter,
        flex: 1,
      }}
    >
      {/* Welcome Text */}
      <View style={{ marginTop: Spacing.base, marginBottom: Spacing.lg }}>
        <Text style={[Typography.h2, { color: Colors.onSurface }]}>
          Welcome Back 👋
        </Text>
        <Text
          style={[
            Typography.bodyMd,
            { color: Colors.secondary, marginTop: Spacing.xs },
          ]}
        >
          Login to continue
        </Text>
      </View>

      {/* Form Fields */}
      <View>
        <InputField
          label="EMAIL ADDRESS"
          placeholder="warehouse.manager@TrackBells.com"
          value={email}
          onChangeText={setEmail}
          icon="mail"
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />

        <InputField
          label="PASSWORD"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          icon="lock"
          secureTextEntry={true}
          error={errors.password}
        />

        {/* Forgot Password */}
        <View style={{ alignItems: 'flex-end', marginBottom: Spacing.md }}>
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text
              style={[
                Typography.bodySm,
                {
                  color: Colors.primaryContainer,
                  fontWeight: '600',
                },
              ]}
            >
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Login Button */}
      <View style={{ marginTop: Spacing.xl }}>
        <CustomButton
          title="Login"
          onPress={handleLogin}
          loading={loading}
        />
      </View>

      {/* Footer */}
      <View style={{ marginTop: 'auto', paddingTop: Spacing.lg }}>
        <View
          style={{
            flexDirection: 'row',
            gap: Spacing.sm,
            opacity: 0.4,
          }}
        >
          <View
            style={{
              flex: 1,
              height: 4,
              backgroundColor: Colors.neutral200,
              borderRadius: 999,
            }}
          />
          <View
            style={{
              flex: 1,
              height: 4,
              backgroundColor: Colors.neutral200,
              borderRadius: 999,
            }}
          />
        </View>

        <View style={{ marginTop: Spacing.sm, alignItems: 'center' }}>
          <Text style={[Typography.bodySm, { color: Colors.secondary }]}>
            No account?{' '}
            <Text
              style={{
                fontWeight: '600',
                color: Colors.onSurface,
              }}
            >
              Contact your administrator.
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
};