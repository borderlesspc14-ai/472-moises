export const Colors = {
  primary: '#1B4FCC',
  primaryDark: '#1e3a8a',
  primaryLight: '#EEF2FF',

  secondary: '#F59E0B',
  secondaryDark: '#D97706',
  secondaryLight: '#FFFBEB',

  success: '#10B981',
  successLight: '#D1FAE5',

  error: '#EF4444',
  errorLight: '#FEE2E2',

  warning: '#F59E0B',
  warningLight: '#FEF3C7',

  info: '#0891B2',
  infoLight: '#E0F2FE',

  background: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E2E8F0',

  text: '#1E293B',
  textMuted: '#64748B',
  textLight: '#94A3B8',
  textInverted: '#FFFFFF',

  // Roles
  roleAdmin: '#7C3AED',
  roleCoord: '#1B4FCC',
  roleLider: '#0891B2',
  roleAtivista: '#059669',
} as const;

export type ColorKey = keyof typeof Colors;
