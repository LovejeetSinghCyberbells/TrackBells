import React from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../styles/colors';
import { Spacing } from '../../styles/spacing';

export const ScreenWrapper = ({ children, scrollable = true }) => {
  const Container = scrollable ? ScrollView : View;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <Container
          contentContainerStyle={
            scrollable
              ? {
                flexGrow: 1,
                paddingTop: Spacing.sm,
                paddingBottom: Spacing.lg,
                paddingHorizontal: Spacing.marginMobile,
              }
              : undefined
          }
          style={!scrollable ? { flex: 1 } : undefined}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </Container>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};