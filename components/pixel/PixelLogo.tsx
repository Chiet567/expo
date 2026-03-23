import React, { useRef, useEffect } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { neonColors } from '@/constants/colors';

const PIXEL_SIZE = 8;

// Pixel art representation of a farm/crop logo (8x8 grid)
const LOGO_PIXELS = [
  [0, 0, 0, 1, 1, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 2, 2, 1, 1, 0],
  [0, 0, 0, 2, 2, 0, 0, 0],
  [0, 0, 0, 2, 2, 0, 0, 0],
  [0, 0, 3, 3, 3, 3, 0, 0],
  [0, 3, 3, 3, 3, 3, 3, 0],
  [3, 3, 3, 3, 3, 3, 3, 3],
];

const COLORS: Record<number, string> = {
  0: 'transparent',
  1: neonColors.success, // leaf top
  2: neonColors.primary, // stem
  3: neonColors.warning, // soil
};

interface PixelBlockProps {
  color: string;
  delay: number;
  size?: number;
}

const PixelBlock: React.FC<PixelBlockProps> = ({ color, delay, size = PIXEL_SIZE }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous glow animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.3,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [delay, scaleAnim, glowAnim]);

  if (color === 'transparent') {
    return <View style={[styles.pixel, { width: size, height: size, backgroundColor: 'transparent' }]} />;
  }

  return (
    <Animated.View
      style={[
        styles.pixel,
        {
          width: size,
          height: size,
          backgroundColor: color,
          transform: [{ scale: scaleAnim }],
          shadowColor: color,
          shadowOpacity: glowAnim,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 0 },
        },
      ]}
    />
  );
};

interface PixelLogoProps {
  size?: number;
  animated?: boolean;
  style?: any;
}

export const PixelLogo: React.FC<PixelLogoProps> = ({ size = 64, animated = true, style }) => {
  const pixelSize = size / 8;
  const containerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(containerAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [animated, containerAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          opacity: containerAnim,
          transform: [{
            rotate: containerAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['-10deg', '0deg'],
            }),
          }],
        },
        style,
      ]}
    >
      {LOGO_PIXELS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((pixel, colIndex) => (
            <PixelBlock
              key={`${rowIndex}-${colIndex}`}
              color={COLORS[pixel]}
              delay={(rowIndex * 8 + colIndex) * 30}
              size={pixelSize}
            />
          ))}
        </View>
      ))}
    </Animated.View>
  );
};

// Floating pixel icon component
interface PixelIconProps {
  icon: 'seed' | 'plant' | 'harvest' | 'sun';
  color?: string;
  size?: number;
  style?: any;
}

const ICON_PIXELS: Record<string, number[][]> = {
  seed: [
    [0, 0, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 0],
    [1, 1, 2, 2, 1, 1],
    [1, 2, 2, 2, 2, 1],
    [0, 1, 2, 2, 1, 0],
    [0, 0, 1, 1, 0, 0],
  ],
  plant: [
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 2, 0, 0, 0],
    [0, 0, 0, 2, 0, 0, 0],
    [0, 1, 1, 2, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1],
  ],
  harvest: [
    [0, 0, 1, 1, 0, 0],
    [0, 1, 2, 2, 1, 0],
    [1, 2, 3, 3, 2, 1],
    [1, 2, 3, 3, 2, 1],
    [0, 1, 2, 2, 1, 0],
    [0, 0, 1, 1, 0, 0],
  ],
  sun: [
    [0, 0, 0, 1, 0, 0, 0],
    [0, 1, 0, 1, 0, 1, 0],
    [0, 0, 1, 2, 1, 0, 0],
    [1, 1, 2, 2, 2, 1, 1],
    [0, 0, 1, 2, 1, 0, 0],
    [0, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ],
};

const ICON_COLORS: Record<string, Record<number, string>> = {
  seed: { 0: 'transparent', 1: neonColors.warning, 2: neonColors.success },
  plant: { 0: 'transparent', 1: neonColors.success, 2: neonColors.primary },
  harvest: { 0: 'transparent', 1: neonColors.success, 2: neonColors.warning, 3: neonColors.secondary },
  sun: { 0: 'transparent', 1: neonColors.warning, 2: neonColors.orange },
};

export const PixelIcon: React.FC<PixelIconProps> = ({ icon, color, size = 48, style }) => {
  const pixels = ICON_PIXELS[icon];
  const colors = ICON_COLORS[icon];
  const pixelSize = size / pixels[0].length;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -5,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 5,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [floatAnim]);

  return (
    <Animated.View
      style={[
        styles.iconContainer,
        { transform: [{ translateY: floatAnim }] },
        style,
      ]}
    >
      {pixels.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((pixel, colIndex) => (
            <View
              key={`${rowIndex}-${colIndex}`}
              style={[
                styles.pixel,
                {
                  width: pixelSize,
                  height: pixelSize,
                  backgroundColor: pixel === 0 ? 'transparent' : (color || colors[pixel]),
                  shadowColor: color || colors[pixel],
                  shadowOpacity: pixel !== 0 ? 0.8 : 0,
                  shadowRadius: 4,
                  shadowOffset: { width: 0, height: 0 },
                },
              ]}
            />
          ))}
        </View>
      ))}
    </Animated.View>
  );
};

// Floating pixel particles
export const FloatingPixels: React.FC<{ count?: number; style?: any }> = ({ count = 5, style }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 200,
    delay: i * 200,
    color: [neonColors.primary, neonColors.secondary, neonColors.warning, neonColors.success][i % 4],
  }));

  return (
    <View style={[styles.floatingContainer, style]}>
      {particles.map((particle) => (
        <FloatingPixel key={particle.id} {...particle} />
      ))}
    </View>
  );
};

const FloatingPixel: React.FC<{ x: number; delay: number; color: string; id: number }> = ({
  x,
  delay,
  color,
}) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [anim, delay]);

  return (
    <Animated.View
      style={[
        styles.floatingPixel,
        {
          left: x,
          backgroundColor: color,
          shadowColor: color,
          shadowOpacity: 0.8,
          shadowRadius: 6,
          opacity: anim.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 1, 0],
          }),
          transform: [
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [200, -50],
              }),
            },
          ],
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
  },
  pixel: {
    borderRadius: 1,
  },
  iconContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  floatingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  floatingPixel: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 2,
  },
});

export default PixelLogo;
