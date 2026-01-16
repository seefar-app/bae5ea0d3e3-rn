import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { User, JobSeeker } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

interface CandidateCardProps {
  candidate: User & { profile: JobSeeker };
  index?: number;
}

export function CandidateCard({ candidate, index = 0 }: CandidateCardProps) {
  const { colors, colorScheme } = useTheme();
  const router = useRouter();
  const { savedCandidates, toggleSaveCandidate } = useStore();

  const isSaved = savedCandidates.includes(candidate.id);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/candidate/${candidate.id}`);
  };

  const handleSave = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleSaveCandidate(candidate.id);
  };

  const formatSalary = (min: number, max: number) => {
    const format = (n: number) =>
      n >= 1000 ? `$${(n / 1000).toFixed(0)}k` : `$${n}`;
    return `${format(min)} - ${format(max)}`;
  };

  return (
    <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
      <Pressable
        onPress={handlePress}
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            shadowColor: colorScheme === 'dark' ? '#000' : '#9333ea',
          },
        ]}
      >
        <View style={styles.header}>
          <Avatar
            source={candidate.avatar}
            name={candidate.name}
            size="lg"
            showStatus
            isOnline={Math.random() > 0.5}
          />
          <Pressable onPress={handleSave} style={styles.saveButton}>
            <Ionicons
              name={isSaved ? 'heart' : 'heart-outline'}
              size={24}
              color={isSaved ? colors.error : colors.textMuted}
            />
          </Pressable>
        </View>

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]}>
              {candidate.name}
            </Text>
            {candidate.isVerified && (
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={colors.primary}
                style={styles.verifiedIcon}
              />
            )}
          </View>
          <Text style={[styles.headline, { color: colors.textSecondary }]}>
            {candidate.profile.headline}
          </Text>
          <Text style={[styles.location, { color: colors.textMuted }]}>
            <Ionicons
              name="location-outline"
              size={12}
              color={colors.textMuted}
            />{' '}
            {candidate.profile.location}
          </Text>
        </View>

        <View style={styles.skills}>
          {candidate.profile.skills.slice(0, 4).map((skill) => (
            <View
              key={skill}
              style={[styles.skill, { backgroundColor: colors.primaryLight }]}
            >
              <Text style={[styles.skillText, { color: colors.primary }]}>
                {skill}
              </Text>
            </View>
          ))}
          {candidate.profile.skills.length > 4 && (
            <Text style={[styles.moreSkills, { color: colors.textMuted }]}>
              +{candidate.profile.skills.length - 4}
            </Text>
          )}
        </View>

        <View style={[styles.footer, { borderTopColor: colors.borderLight }]}>
          <View style={styles.footerItem}>
            <Badge
              label={candidate.profile.availability.replace('_', ' ')}
              variant="success"
              size="sm"
            />
          </View>
          <Text style={[styles.salary, { color: colors.primary }]}>
            {formatSalary(
              candidate.profile.expectedSalary.min,
              candidate.profile.expectedSalary.max
            )}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  saveButton: {
    padding: 4,
  },
  info: {
    marginTop: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
  },
  verifiedIcon: {
    marginLeft: 6,
  },
  headline: {
    fontSize: 14,
    marginTop: 4,
  },
  location: {
    fontSize: 12,
    marginTop: 4,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  skill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillText: {
    fontSize: 12,
    fontWeight: '500',
  },
  moreSkills: {
    fontSize: 12,
    alignSelf: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginTop: 16,
    borderTopWidth: 1,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  salary: {
    fontSize: 16,
    fontWeight: '600',
  },
});