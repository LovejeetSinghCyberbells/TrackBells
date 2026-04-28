import { Platform } from 'react-native';

const fontFamily = Platform.select({
  ios: 'Inter',
  android: 'Inter',
  default: 'System',
});

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.32,
    fontWeight: '700',
    fontFamily,
  },
  h2: {
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.16,
    fontWeight: '700',
    fontFamily,
  },
  h3: {
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0,
    fontWeight: '600',
    fontFamily,
  },
  bodyLg: {
    fontSize: 18,
    lineHeight: 28,
    letterSpacing: 0,
    fontWeight: '400',
    fontFamily,
  },
  bodyMd: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    fontWeight: '400',
    fontFamily,
  },
  bodySm: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    fontWeight: '400',
    fontFamily,
  },
  labelCaps: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.8,
    fontWeight: '600',
    fontFamily,
    textTransform: 'uppercase',
  },
  numericData: {
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.16,
    fontWeight: '700',
    fontFamily,
  },
};