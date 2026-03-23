import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { neonColors } from '@/constants/colors';

interface NeonButtonProps {
  title: string;
  onPress: (() => void) | (() => Promise<void>);
  variant?: string;
  size?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
  textStyle,
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary': return neonColors.primary;
      case 'secondary': return neonColors.secondary;
      case 'danger': return neonColors.danger;
      case 'purple': return neonColors.purple;
      default: return neonColors.primary;
    }
  };

  const getPadding = () => {
    if (size === 'small') return { paddingVertical: 8, paddingHorizontal: 16 };
    if (size === 'large') return { paddingVertical: 16, paddingHorizontal: 32 };
    return { paddingVertical: 12, paddingHorizontal: 24 };
  };

  const getFontSize = () => {
    if (size === 'small') return 14;
    if (size === 'large') return 18;
    return 16;
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={0.8}
        style={[
          styles.button,
          getPadding(),
          {
            backgroundColor: getBackgroundColor(),
            shadowColor: getBackgroundColor(),
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
      >
        <Text style={[styles.text, { fontSize: getFontSize() }, textStyle]}>
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  text: {
    color: neonColors.darker,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});