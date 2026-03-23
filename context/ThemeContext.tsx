import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useCallback, useMemo } from 'react';

export type ThemeType = 'dark' | 'light';

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  purple: string;
  pink: string;
  cyan: string;
  yellow: string;
  orange: string;
  background: string;
  surface: string;
  card: string;
  border: string;
  text: {
    primary: string;
    secondary: string;
    muted: string;
  };
  gradient: {
    primary: [string, string];
    secondary: [string, string];
    purple: [string, string];
    dark: [string, string];
    neon: [string, string, string];
  };
}

interface ThemeContextType {
  theme: ThemeType;
  colors: ThemeColors;
  toggleTheme: () => void;
  setTheme: (theme: ThemeType) => void;
  isDark: boolean;
}

const neonColors = {
  primary: '#00f5d4',
  secondary: '#ff006e',
  accent: '#fb5607',
  success: '#06ffa5',
  warning: '#ffbe0b',
  danger: '#ff006e',
  info: '#3a86ff',
  purple: '#8338ec',
  pink: '#ff006e',
  cyan: '#00f5d4',
  yellow: '#ffbe0b',
  orange: '#fb5607',
};

const darkColors: ThemeColors = {
  ...neonColors,
  background: '#0a0a0f',
  surface: '#1a1a25',
  card: '#12121a',
  border: '#2a2a3a',
  text: {
    primary: '#ffffff',
    secondary: '#a0a0b0',
    muted: '#6a6a7a',
  },
  gradient: {
    primary: ['#00f5d4', '#00bbf9'] as [string, string],
    secondary: ['#ff006e', '#fb5607'] as [string, string],
    purple: ['#8338ec', '#3a86ff'] as [string, string],
    dark: ['#0a0a0f', '#1a1a25'] as [string, string],
    neon: ['#00f5d4', '#ff006e', '#fb5607'] as [string, string, string],
  },
};

const lightColors: ThemeColors = {
  ...neonColors,
  background: '#f5f5f7',
  surface: '#ffffff',
  card: '#ffffff',
  border: '#e0e0e8',
  text: {
    primary: '#1a1a25',
    secondary: '#4a4a5a',
    muted: '#8a8a9a',
  },
  gradient: {
    primary: ['#00f5d4', '#00bbf9'] as [string, string],
    secondary: ['#ff006e', '#fb5607'] as [string, string],
    purple: ['#8338ec', '#3a86ff'] as [string, string],
    dark: ['#f5f5f7', '#ffffff'] as [string, string],
    neon: ['#00d4b8', '#e6005f', '#e04d00'] as [string, string, string],
  },
};

export const [ThemeProvider, useTheme] = createContextHook<ThemeContextType>(() => {
  const [theme, setThemeState] = useState<ThemeType>('dark');

  // Load theme from storage on mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('farmio-theme');
        if (savedTheme === 'dark' || savedTheme === 'light') {
          setThemeState(savedTheme);
        }
      } catch {
        // Ignore storage errors
      }
    };
    void loadTheme();
  }, []);

  // Save theme to storage when changed
  const setTheme = useCallback(async (newTheme: ThemeType) => {
    setThemeState(newTheme);
    try {
      await AsyncStorage.setItem('farmio-theme', newTheme);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    void setTheme(newTheme);
  }, [theme, setTheme]);

  const colors = useMemo(() => (theme === 'dark' ? darkColors : lightColors), [theme]);
  const isDark = useMemo(() => theme === 'dark', [theme]);

  return useMemo(() => ({
    theme,
    colors,
    toggleTheme,
    setTheme,
    isDark,
  }), [theme, colors, toggleTheme, setTheme, isDark]);
});

export default useTheme;
