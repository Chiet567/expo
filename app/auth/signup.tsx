import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Leaf } from 'lucide-react-native';
import { router } from 'expo-router';
import { neonColors } from '@/constants/colors';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { NeonInput } from '@/components/ui/NeonInput';
import { useAuth } from '@/hooks/useAuth';

export default function SignupScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signUp, user } = useAuth();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (user) {
      router.replace('/(tabs)');
      return;
    }
    
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [user, fadeAnim]);

  const handleSignup = async () => {
    try {
      setError('');
      
      if (!fullName || !email || !password) {
        setError('Please fill in all fields');
        return;
      }
      
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      
      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      
      await signUp(email, password, fullName);
      router.replace('/(tabs)');
    } catch {
      setError('Failed to create account. Email may already be in use.');
    }
  };

  return (
    <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
              <View style={styles.logoContainer}>
                <View style={styles.logo}>
                  <Leaf size={40} color={neonColors.secondary} />
                </View>
              </View>
              
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Join Farmio today</Text>

              <NeonCard style={styles.formCard} glowColor={neonColors.secondary}>
                {error ? (
                  <Text style={styles.errorText}>{error}</Text>
                ) : null}
                
                <NeonInput
                  label="Full Name"
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Enter your full name"
                  autoCapitalize="words"
                />
                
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
                  placeholder="Create a password"
                  secureTextEntry
                />
                
                <NeonInput
                  label="Confirm Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm your password"
                  secureTextEntry
                />

                <NeonButton
                  title="Create Account"
                  onPress={handleSignup}
                  variant="secondary"
                  size="large"
                  style={{ marginTop: 8 }}
                />

                <Text 
                  style={styles.link}
                  onPress={() => router.push('/auth/login')}
                >
                  Already have an account? Sign In
                </Text>
              </NeonCard>
            </Animated.View>
          </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: neonColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: neonColors.secondary,
    shadowColor: neonColors.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: neonColors.text.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: neonColors.text.secondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  formCard: {
    padding: 24,
  },
  errorText: {
    color: neonColors.danger,
    textAlign: 'center',
    marginBottom: 16,
  },
  link: {
    color: neonColors.secondary,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 24,
  },
});