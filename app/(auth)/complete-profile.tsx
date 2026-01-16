import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';

const skillSuggestions = [
  'JavaScript',
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'SQL',
  'AWS',
  'Docker',
  'Git',
  'Figma',
];

const industries = [
  'Technology',
  'Finance',
  'Healthcare',
  'Education',
  'Marketing',
  'Design',
  'Sales',
  'Engineering',
];

export default function CompleteProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { user, completeProfile, isLoading } = useAuthStore();

  const isJobSeeker = user?.role === 'jobSeeker';

  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [industry, setIndustry] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');

  const handleSkillToggle = (skill: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleComplete = async () => {
    const profileData = isJobSeeker
      ? {
          headline,
          bio,
          skills: selectedSkills,
          location,
          industry,
          expectedSalary: {
            min: parseInt(salaryMin) || 0,
            max: parseInt(salaryMax) || 0,
            currency: 'USD',
          },
        }
      : {
          companyName,
          bio,
          industry,
          location,
          websiteUrl,
        };

    const success = await completeProfile(profileData);
    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    }
  };

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={colors.gradient.dark}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
            <View style={styles.headerTop}>
              <Text style={styles.stepLabel}>Step 2 of 2</Text>
              <Pressable onPress={handleSkip}>
                <Text style={[styles.skipText, { color: colors.primary }]}>Skip</Text>
              </Pressable>
            </View>
            <Text style={styles.title}>Complete Your Profile</Text>
            <Text style={styles.subtitle}>
              Help us personalize your experience
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(200).duration(400)}
            style={styles.avatarSection}
          >
            <Avatar source={user?.avatar} name={user?.name} size="xl" />
            <Pressable style={[styles.changePhotoButton, { borderColor: colors.primary }]}>
              <Ionicons name="camera" size={16} color={colors.primary} />
              <Text style={[styles.changePhotoText, { color: colors.primary }]}>
                Change Photo
              </Text>
            </Pressable>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(300).duration(400)}
            style={styles.form}
          >
            {isJobSeeker ? (
              <>
                <Input
                  label="Professional Headline"
                  placeholder="e.g., Senior Software Engineer"
                  value={headline}
                  onChangeText={setHeadline}
                  icon="briefcase-outline"
                />

                <Input
                  label="Bio"
                  placeholder="Tell us about yourself..."
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  numberOfLines={3}
                  icon="document-text-outline"
                />

                <Input
                  label="Location"
                  placeholder="San Francisco, CA"
                  value={location}
                  onChangeText={setLocation}
                  icon="location-outline"
                />

                <View style={styles.skillsSection}>
                  <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
                    Skills
                  </Text>
                  <View style={styles.skillsGrid}>
                    {skillSuggestions.map((skill) => (
                      <Pressable
                        key={skill}
                        onPress={() => handleSkillToggle(skill)}
                        style={[
                          styles.skillChip,
                          {
                            backgroundColor: selectedSkills.includes(skill)
                              ? colors.primary
                              : colors.surface,
                            borderColor: selectedSkills.includes(skill)
                              ? colors.primary
                              : colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.skillChipText,
                            {
                              color: selectedSkills.includes(skill)
                                ? '#ffffff'
                                : colors.text,
                            },
                          ]}
                        >
                          {skill}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>

                <View style={styles.salarySection}>
                  <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
                    Expected Salary Range (USD/year)
                  </Text>
                  <View style={styles.salaryInputs}>
                    <Input
                      placeholder="Min"
                      value={salaryMin}
                      onChangeText={setSalaryMin}
                      keyboardType="numeric"
                      containerStyle={{ flex: 1, marginRight: 8 }}
                    />
                    <Input
                      placeholder="Max"
                      value={salaryMax}
                      onChangeText={setSalaryMax}
                      keyboardType="numeric"
                      containerStyle={{ flex: 1, marginLeft: 8 }}
                    />
                  </View>
                </View>
              </>
            ) : (
              <>
                <Input
                  label="Company Name"
                  placeholder="Your company name"
                  value={companyName}
                  onChangeText={setCompanyName}
                  icon="business-outline"
                />

                <Input
                  label="Company Bio"
                  placeholder="Tell us about your company..."
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  numberOfLines={3}
                  icon="document-text-outline"
                />

                <Input
                  label="Location"
                  placeholder="New York, NY"
                  value={location}
                  onChangeText={setLocation}
                  icon="location-outline"
                />

                <Input
                  label="Website"
                  placeholder="https://yourcompany.com"
                  value={websiteUrl}
                  onChangeText={setWebsiteUrl}
                  keyboardType="url"
                  icon="globe-outline"
                />

                <View style={styles.industrySection}>
                  <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
                    Industry
                  </Text>
                  <View style={styles.skillsGrid}>
                    {industries.map((ind) => (
                      <Pressable
                        key={ind}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                          setIndustry(ind);
                        }}
                        style={[
                          styles.skillChip,
                          {
                            backgroundColor: industry === ind
                              ? colors.primary
                              : colors.surface,
                            borderColor: industry === ind
                              ? colors.primary
                              : colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.skillChipText,
                            {
                              color: industry === ind ? '#ffffff' : colors.text,
                            },
                          ]}
                        >
                          {ind}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </>
            )}

            <Button
              title="Complete Profile"
              onPress={handleComplete}
              loading={isLoading}
              fullWidth
              style={styles.completeButton}
            />
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  header: {
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '500',
  },
  skipText: {
    fontSize: 15,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 8,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  changePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 12,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  form: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 12,
  },
  skillsSection: {
    marginBottom: 24,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  skillChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  salarySection: {
    marginBottom: 24,
  },
  salaryInputs: {
    flexDirection: 'row',
  },
  industrySection: {
    marginBottom: 24,
  },
  completeButton: {
    marginTop: 16,
    marginBottom: 24,
  },
});