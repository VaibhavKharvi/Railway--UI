export const lightTheme = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  primary: '#FF6B35',
  primaryDark: '#F7931E',
  primaryLight: '#FFF0EB',
};

export const darkTheme = {
  background: '#0F172A',
  card: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#334155',
  primary: '#FF6B35',
  primaryDark: '#F7931E',
  primaryLight: '#FF6B3520',
};

export const getTheme = (isDarkMode) => (isDarkMode ? darkTheme : lightTheme);
