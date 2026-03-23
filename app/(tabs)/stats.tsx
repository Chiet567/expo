import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { neonColors } from '@/constants/colors';

export default function StatsScreen() {
  return (
    <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.title}>Farm Statistics</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Total Products</Text>
          <Text style={styles.value}>120</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Total Orders</Text>
          <Text style={styles.value}>75</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Revenue</Text>
          <Text style={styles.value}>$12,500</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, padding: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: neonColors.text.primary, marginBottom: 24 },
  card: { backgroundColor: neonColors.surface, padding: 16, borderRadius: 16, marginBottom: 12 },
  label: { fontSize: 14, color: neonColors.text.secondary },
  value: { fontSize: 20, fontWeight: 'bold', color: neonColors.text.primary, marginTop: 4 },
});