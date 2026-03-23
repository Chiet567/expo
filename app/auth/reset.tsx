import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { neonColors } from '@/constants/colors';

export default function ResetScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.link}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: neonColors.dark,
  },
  title: {
    fontSize: 24,
    color: neonColors.primary,
    marginBottom: 20,
  },
  link: {
    color: neonColors.text?.secondary ?? '#aaa',
    fontSize: 16,
  },
});