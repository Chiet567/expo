import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Github, Twitter, Mail, Globe, Heart, Leaf, Zap, Shield } from 'lucide-react-native';
import { neonColors } from '@/constants/colors';
import { NeonCard } from '@/components/ui/NeonCard';
import { NeonButton } from '@/components/ui/NeonButton';
import { useAuth } from '@/hooks/useAuth';
import { router } from 'expo-router';

const TEAM_MEMBERS = [
  {
    name: 'BELKAID CHIET MOHAMED EL AMINE',
    role: 'Founder & CEO',
    bio: 'Bug Hunter',
  },
  {
    name: 'Michael Chen',
    role: 'Lead Developer',
    bio: 'Full-stack developer with a love for agriculture tech.',
  },
  {
    name: 'Emma Williams',
    role: 'Product Designer',
    bio: 'Creating beautiful experiences for farmers worldwide.',
  },
];

const FEATURES = [
  {
    icon: Leaf,
    title: 'Sustainable Farming',
    description: 'Helping farmers adopt eco-friendly practices.',
    color: neonColors.success,
  },
  {
    icon: Zap,
    title: 'Real-time Analytics',
    description: 'Track your farm performance instantly.',
    color: neonColors.warning,
  },
  {
    icon: Shield,
    title: 'Secure Data',
    description: 'Your farm data is encrypted and protected.',
    color: neonColors.purple,
  },
  {
    icon: Heart,
    title: 'Built with Love',
    description: 'Made by farmers, for farmers.',
    color: neonColors.secondary,
  },
];

export default function AboutScreen() {
  const { user, signOut } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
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
  }, [fadeAnim, slideAnim]);

  const handleSignOut = async () => {
    await signOut();
    router.replace('/auth/login');
  };

  const _openLink = (url: string) => {
    void Linking.openURL(url);
  };

  return (
    <LinearGradient colors={neonColors.gradient.dark} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Leaf size={40} color={neonColors.primary} />
              </View>
            </View>
            <Text style={styles.title}>Farmio</Text>
            <Text style={styles.version}>Version 1.0.0</Text>
            <Text style={styles.description}>
              Modern farm management made simple. Track your products, animals, and sales all in one place.
            </Text>
          </Animated.View>

          <Animated.View style={[styles.featuresGrid, { opacity: fadeAnim }]}>
            {FEATURES.map((feature) => (
              <NeonCard
                key={feature.title}
                style={styles.featureCard}
                glowColor={feature.color}
              >
                <feature.icon size={32} color={feature.color} />
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </NeonCard>
            ))}
          </Animated.View>

          <NeonCard style={styles.teamCard} glowColor={neonColors.cyan}>
            <Text style={styles.sectionTitle}>Meet the Team</Text>
            {TEAM_MEMBERS.map((member) => (
              <View key={member.name} style={styles.teamMember}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{member.name.charAt(0)}</Text>
                </View>
                <View style={styles.memberInfo}>
                  <Text style={styles.memberName}>{member.name}</Text>
                  <Text style={styles.memberRole}>{member.role}</Text>
                  <Text style={styles.memberBio}>{member.bio}</Text>
                </View>
              </View>
            ))}
          </NeonCard>

          <NeonCard style={styles.contactCard} glowColor={neonColors.purple}>
            <Text style={styles.sectionTitle}>Connect With Us</Text>
            <View style={styles.socialLinks}>
              <View style={styles.socialButton}>
                <Github size={24} color={neonColors.text.primary} />
              </View>
              <View style={styles.socialButton}>
                <Twitter size={24} color={neonColors.text.primary} />
              </View>
              <View style={styles.socialButton}>
                <Mail size={24} color={neonColors.text.primary} />
              </View>
              <View style={styles.socialButton}>
                <Globe size={24} color={neonColors.text.primary} />
              </View>
            </View>
          </NeonCard>

          {user && (
            <View style={styles.accountSection}>
              <Text style={styles.sectionTitle}>Account</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <NeonButton
                title="Sign Out"
                onPress={handleSignOut}
                variant="danger"
                size="large"
              />
            </View>
          )}

          <Text style={styles.footer}>
            Made with <Heart size={12} color={neonColors.secondary} fill={neonColors.secondary} /> by the Farmio Team
          </Text>
        </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    marginBottom: 16,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: neonColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: neonColors.primary,
    shadowColor: neonColors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: neonColors.text.primary,
  },
  version: {
    fontSize: 14,
    color: neonColors.text.secondary,
    marginTop: 4,
  },
  description: {
    fontSize: 16,
    color: neonColors.text.secondary,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  featureCard: {
    width: '48%',
    alignItems: 'center',
    padding: 20,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: neonColors.text.primary,
    marginTop: 12,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 12,
    color: neonColors.text.secondary,
    marginTop: 8,
    textAlign: 'center',
  },
  teamCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: neonColors.text.primary,
    marginBottom: 16,
  },
  teamMember: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: neonColors.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: neonColors.purple,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: neonColors.text.primary,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: neonColors.text.primary,
  },
  memberRole: {
    fontSize: 14,
    color: neonColors.primary,
    marginTop: 2,
  },
  memberBio: {
    fontSize: 12,
    color: neonColors.text.secondary,
    marginTop: 4,
  },
  contactCard: {
    marginBottom: 16,
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: neonColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accountSection: {
    marginTop: 16,
    marginBottom: 32,
  },
  userEmail: {
    fontSize: 14,
    color: neonColors.text.secondary,
    marginBottom: 16,
  },
  footer: {
    fontSize: 14,
    color: neonColors.text.muted,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
});