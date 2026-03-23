import React from 'react';
import { StyleSheet, ViewStyle, TouchableOpacity, View } from 'react-native';
import { neonColors } from '@/constants/colors';

interface NeonCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: string[];
  onPress?: () => void;
  glowColor?: string;
}

export const NeonCard: React.FC<NeonCardProps> = ({
  children,
  style,
  glowColor = neonColors.primary,
  onPress,
}) => {
  const CardContent = (
    <View
      style={[
        styles.card,
        {
          borderColor: glowColor,
          shadowColor: glowColor,
          backgroundColor: neonColors.card,
        },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        {CardContent}
      </TouchableOpacity>
    );
  }

  return CardContent;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
});