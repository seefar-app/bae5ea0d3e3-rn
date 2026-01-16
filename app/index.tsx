import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useAuthStore } from '@/store/useAuthStore';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';

const { height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isAuthenticated, isOnboarded, setSelectedRole } = useAuthStore();
  const [showContent, setShowContent] = useState(false);

  const glowOpacity = useSharedValue(0.5);

  useEffect(() => {
    glowOpacity.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    const timer = setTimeout(() => {
      if (isAuthenticated && isOnboarded) {
        router.replace('/(tabs)');
      } else {
        setShowContent(true);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isAuthenticated, isOnboarded]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handleRoleSelect = (role: 'jobSeeker' | 'recruiter') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedRole(role);
    router.push('/(auth)/login');
  };

  if (!showContent) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: '#0f172a' }]}>
        <Animated.View style={glowStyle}>
          <LinearGradient
            colors={['#9333ea', '#c026d3', '#7c3aed']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}
          >
            <Ionicons name="briefcase" size={48} color="#ffffff" />
          </LinearGradient>
        </Animated.View>
        <Animated.Text
          entering={FadeInUp.delay(300).duration(500)}
          style={styles.logoText}
        >
          TalentHub
        </Animated.Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200',
      }}
      style={styles.container}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(15, 23, 42, 0.4)', 'rgba(15, 23, 42, 0.95)']}
        style={styles.gradient}
      >
        <View style={[styles.content, { paddingTop: insets.top + 40 }]}>
          <Animated.View
            entering={FadeInDown.delay(200).duration(600)}
            style={styles.header}
          >
            <LinearGradient
              colors={colors.gradient.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoContainer}
            >
              <Ionicons name="briefcase" size={36} color="#ffffff" />
            </LinearGradient>
            <Text style={styles.brandName}>TalentHub</Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(400).duration(600)}
            style={styles.heroSection}
          >
            <Text style={styles.heroTitle}>
              Your Career{'\n'}
              <Text style={styles.heroHighlight}>Starts Here</Text>
            </Text>
            <Text style={styles.heroSubtitle}>
              Connect with top companies and talented professionals.
              Find your perfect match in minutes.
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(600).duration(600)}
            style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}
          >
            <Text style={styles.roleTitle}>I am a...</Text>

            <Pressable
              onPress={() => handleRoleSelect('jobSeeker')}
              style={({ pressed }) => [
                styles.roleCard,
                pressed && styles.roleCardPressed,
              ]}
            >
              <LinearGradient
                colors={colors.gradient.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.roleCardGradient}
              >
                <View style={styles.roleIcon}>
                  <Ionicons name="person" size={24} color="#ffffff" />
                </View>
                <View style={styles.roleInfo}>
                  <Text style={styles.roleCardTitle}>Job Seeker</Text>
                  <Text style={styles.roleCardDescription}>
                    Looking for my next opportunity
                  </Text>
                </View>
                <Ionicons name="arrow-forward" size={24} color="#ffffff" />
              </LinearGradient>
            </Pressable>

            <Pressable
              onPress={() => handleRoleSelect('recruiter')}
              style={({ pressed }) => [
                styles.roleCard,
                pressed && styles.roleCardPressed,
              ]}
            >
              <View style={styles.roleCardOutline}>
                <View style={[styles.roleIcon, { backgroundColor: 'rgba(147, 51, 234, 0.2)' }]}>
                  <Ionicons name="business" size={24} color={colors.primary} />
                </View>
                <View style={styles.roleInfo}>
                  <Text style={[styles.roleCardTitle, { color: '#ffffff' }]}>
                    Recruiter
                  </Text>
                  <Text style={[styles.roleCardDescription, { color: 'rgba(255,255,255,0.7)' }]}>
                    Hiring top talent for my company
                  </Text>
                </View>
                <Ionicons name="arrow-forward" size={24} color="#ffffff" />
              </View>
            </Pressable>

            <View style={styles.terms}>
              <Text style={styles.termsText}>
                By continuing, you agree to our{' '}
                <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </View>
          </Animated.View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoGradient: {
    width: 100,
    height: 100,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 16,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginLeft: 12,
  },
  heroSection: {
    flex: 1,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 44,
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: 52,
  },
  heroHighlight: {
    color: '#c084fc',
  },
  heroSubtitle: {
    fontSize: 17,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 16,
    lineHeight: 26,
  },
  footer: {
    gap: 12,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  roleCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  roleCardPressed: {
    transform: [{ scale: 0.98 }],
  },
  roleCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  roleCardOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
  },
  roleIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleInfo: {
    flex: 1,
    marginLeft: 16,
  },
  roleCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  roleCardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  terms: {
    marginTop: 12,
  },
  termsText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: '#c084fc',
  },
});