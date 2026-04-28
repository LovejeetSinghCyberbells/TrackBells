import React from 'react';
import { View } from 'react-native';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { HeaderCard } from '../../components/common/HeaderCard';
import { LoginForm } from '../../components/auth/LoginForm';
import { Spacing } from '../../styles/spacing';

const LoginScreen = ({ navigation }) => {
  

  return (
    <ScreenWrapper scrollable={true}>
      <HeaderCard />
      <View style={{ height: Spacing.sm }} />
      <LoginForm navigation={navigation} />
    </ScreenWrapper>
  );
};

export default LoginScreen;