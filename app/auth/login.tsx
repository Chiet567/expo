import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Leaf } from 'lucide-react-native';
import { router } from 'expo-router'
import { neonColors } from '@/constants/colors';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonInput } from '@/components/ui/NeonInput';
import { useAuth } from '@/hooks/useAuth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn, user } = useAuth();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    if (user) {
      router.replace('/(tabs)');
      return;
    }
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [user, fadeAnim, slideAnim]);

  const handleLogin = async () => {
    try {
      setError('');
      await signIn(email, password);
      router.replace('/(tabs)');
    } catch {
      setError('Invalid email or password');
    }
  };

  return (
    <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Leaf size={48} color={neonColors.primary} />
              </View>
            </View>
            
            <Text style={styles.title}>Welcome to Farmio</Text>
            <Text style={styles.subtitle}>Manage your farm with ease</Text>

            <NeonCard style={styles.formCard} glowColor={neonColors.primary}>
              {error ? (
                <Text style={styles.errorText}>{error}</Text>
              ) : null}
              
              <NeonInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <NeonInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
              />

              <NeonButton
                title="Sign In"
                onPress={handleLogin}
                variant="primary"
                size="large"
                style={{ marginTop: 8 }}
              />

              <View style={styles.links}>
                <Text 
                  style={styles.link}
                  onPress={() => router.push('/auth/reset')}
                >
                  Forgot Password?
                </Text>
                <Text 
                  style={styles.link}
                  onPress={() => router.push('/auth/signup')}
                >
                  Create Account
                </Text>
              </View>
            </NeonCard>
          </Animated.View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: neonColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: neonColors.primary,
    shadowColor: neonColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: neonColors.text.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: neonColors.text.secondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  formCard: {
    padding: 24,
  },
  errorText: {
    color: neonColors.danger,
    textAlign: 'center',
    marginBottom: 16,
  },
  links: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  link: {
    color: neonColors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});