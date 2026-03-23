export const neonColors = {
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
  dark: '#0a0a0f',
  darker: '#050508',
  card: '#12121a',
  surface: '#1a1a25',
  border: '#2a2a3a',
  text: {
    primary: '#ffffff',
    secondary: '#a0a0b0',
    muted: '#6a6a7a',
  },
  gradient: {
    primary: ['#00f5d4', '#00bbf9'] as const,
    secondary: ['#ff006e', '#fb5607'] as const,
    purple: ['#8338ec', '#3a86ff'] as const,
    dark: ['#0a0a0f', '#1a1a25'] as const,
    neon: ['#00f5d4', '#ff006e', '#fb5607'] as const,
    light: ['#ffffff', '#f0f0f0'], // ✅ أضفنا Light gradient
  },
};

export const glowEffects = {
  primary: {
    shadowColor: '#00f5d4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  secondary: {
    shadowColor: '#ff006e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  purple: {
    shadowColor: '#8338ec',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
};

export default {
  light: {
    text: '#000',
    background: '#fff',
    tint: neonColors.primary,
    tabIconDefault: '#ccc',
    tabIconSelected: neonColors.primary,
    gradient: neonColors.gradient.light, // ✅ نربط gradient مع Light Mode
  },
  dark: {
    text: '#fff',
    background: neonColors.dark,
    tint: neonColors.primary,
    tabIconDefault: '#666',
    tabIconSelected: neonColors.primary,
    gradient: neonColors.gradient.dark,
  },
};