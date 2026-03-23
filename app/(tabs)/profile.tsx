import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { router } from 'expo-router';
import { NeonButton } from '@/components/ui/NeonButton';
import { neonColors } from '@/constants/colors';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [fullName, setFullName] = useState<string>('');

  useEffect(() => {
    if (!user) {
      router.replace('/auth/login');
    } else {
      // استخدم full_name من metadata
      setFullName(user.user_metadata?.full_name ?? 'No Name');
    }
  }, [user]);

  if (!user) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>{fullName}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>
      </View>

      <NeonButton
        title="Logout"
        onPress={async () => {
          await signOut();
          router.replace('/auth/login');
        }}
        variant="danger"
        style={styles.logoutButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: neonColors.surface,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: neonColors.text.primary,
    marginBottom: 32,
  },
  infoRow: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: neonColors.text.secondary,
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: neonColors.text.primary,
  },
  logoutButton: {
    marginTop: 32,
    alignSelf: 'stretch',
  },
});