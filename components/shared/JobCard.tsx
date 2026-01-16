import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { Job } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/Badge';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: Job;
  index?: number;
  variant?: 'default' | 'featured' | 'compact';
}

export function JobCard({ job, index = 0, variant = 'default' }: JobCardProps) {
  const { colors, colorScheme } = useTheme();
  const router = useRouter();
  const { savedJobs, toggleSaveJob } = useStore();

  const isSaved = savedJobs.includes(job.id);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/job/${job.id}`);
  };

  const handleSave = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleSaveJob(job.id);
  };

  const formatSalary = (min: number, max: number) => {
    const format = (n: number) =>
      n >= 1000 ? `$${(n / 1000).toFixed(0)}k` : `$${n}`;
    return `${format(min)} - ${format(max)}`;
  };

  if (variant === 'featured') {
    return (
      <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
        <Pressable onPress={handlePress}>
          <LinearGradient
            colors={colors.gradient.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featuredCard}
          >
            <View style={styles.featuredHeader}>
              <View style={styles.companyInfo}>
                <Image
                  source={{ uri: job.recruiter?.companyLogo }}
                  style={styles.featuredLogo}
                  contentFit="cover"
                />
                <View style={styles.companyText}>
                  <Text style={styles.featuredCompany}>
                    {job.recruiter?.companyName}
                  </Text>
                  <Text style={styles.featuredLocation}>
                    <Ionicons name="location-outline" size={12} color="rgba(255,255,255,0.8)" />{' '}
                    {job.location}
                  </Text>
                </View>
              </View>
              <Pressable onPress={handleSave} style={styles.saveButton}>
                <Ionicons
                  name={isSaved ? 'bookmark' : 'bookmark-outline'}
                  size={24}
                  color="#ffffff"
                />
              </Pressable>
            </View>

            <Text style={styles.featuredTitle}>{job.title}</Text>

            <View style={styles.featuredTags}>
              {job.skills.slice(0, 3).map((skill) => (
                <View key={skill} style={styles.featuredTag}>
                  <Text style={styles.featuredTagText}>{skill}</Text>
                </View>
              ))}
            </View>

            <View style={styles.featuredFooter}>
              <Text style={styles.featuredSalary}>
                {formatSalary(job.salaryMin, job.salaryMax)}/yr
              </Text>
              <View style={styles.featuredMeta}>
                <Ionicons name="people-outline" size={14} color="rgba(255,255,255,0.8)" />
                <Text style={styles.featuredMetaText}>
                  {job.applicantCount} applicants
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Pressable>
      </Animated.View>
    );
  }

  if (variant === 'compact') {
    return (
      <Animated.View entering={FadeInDown.delay(index * 50).duration(300)}>
        <Pressable
          onPress={handlePress}
          style={[
            styles.compactCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Image
            source={{ uri: job.recruiter?.companyLogo }}
            style={styles.compactLogo}
            contentFit="cover"
          />
          <View style={styles.compactContent}>
            <Text
              style={[styles.compactTitle, { color: colors.text }]}
              numberOfLines={1}
            >
              {job.title}
            </Text>
            <Text
              style={[styles.compactCompany, { color: colors.textSecondary }]}
            >
              {job.recruiter?.companyName}
            </Text>
          </View>
          <Text style={[styles.compactSalary, { color: colors.primary }]}>
            {formatSalary(job.salaryMin, job.salaryMax)}
          </Text>
        </Pressable>
      </Animated.View>
    );
  }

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
          <View style={styles.companyInfo}>
            <Image
              source={{ uri: job.recruiter?.companyLogo }}
              style={styles.logo}
              contentFit="cover"
            />
            <View style={styles.companyText}>
              <Text style={[styles.company, { color: colors.textSecondary }]}>
                {job.recruiter?.companyName}
              </Text>
              <Text style={[styles.location, { color: colors.textMuted }]}>
                <Ionicons
                  name="location-outline"
                  size={12}
                  color={colors.textMuted}
                />{' '}
                {job.location}
              </Text>
            </View>
          </View>
          <Pressable onPress={handleSave} style={styles.saveButtonDefault}>
            <Ionicons
              name={isSaved ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={isSaved ? colors.primary : colors.textMuted}
            />
          </Pressable>
        </View>

        <Text style={[styles.title, { color: colors.text }]}>{job.title}</Text>

        <View style={styles.tags}>
          <Badge label={job.jobType.replace('_', ' ')} variant="default" size="sm" />
          <Badge label={job.experienceLevel} variant="info" size="sm" />
          {job.isRemote && (
            <Badge label="Remote" variant="success" size="sm" />
          )}
        </View>

        <View style={styles.skills}>
          {job.skills.slice(0, 4).map((skill) => (
            <View
              key={skill}
              style={[styles.skill, { backgroundColor: colors.primaryLight }]}
            >
              <Text style={[styles.skillText, { color: colors.primary }]}>
                {skill}
              </Text>
            </View>
          ))}
          {job.skills.length > 4 && (
            <Text style={[styles.moreSkills, { color: colors.textMuted }]}>
              +{job.skills.length - 4} more
            </Text>
          )}
        </View>

        <View style={[styles.footer, { borderTopColor: colors.borderLight }]}>
          <View>
            <Text style={[styles.salary, { color: colors.primary }]}>
              {formatSalary(job.salaryMin, job.salaryMax)}
              <Text style={styles.salaryPeriod}>/year</Text>
            </Text>
          </View>
          <Text style={[styles.posted, { color: colors.textMuted }]}>
            {formatDistanceToNow(job.createdAt, { addSuffix: true })}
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
    marginBottom: 16,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
  },
  companyText: {
    marginLeft: 12,
    flex: 1,
  },
  company: {
    fontSize: 14,
    fontWeight: '500',
  },
  location: {
    fontSize: 12,
    marginTop: 2,
  },
  saveButtonDefault: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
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
    borderTopWidth: 1,
  },
  salary: {
    fontSize: 18,
    fontWeight: '700',
  },
  salaryPeriod: {
    fontSize: 14,
    fontWeight: '400',
  },
  posted: {
    fontSize: 12,
  },

  // Featured styles
  featuredCard: {
    borderRadius: 24,
    padding: 20,
    marginRight: 16,
    width: 280,
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  featuredLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  featuredCompany: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  featuredLocation: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  saveButton: {
    padding: 4,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 12,
  },
  featuredTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  featuredTag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  featuredTagText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#ffffff',
  },
  featuredFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredSalary: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredMetaText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginLeft: 4,
  },

  // Compact styles
  compactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  compactLogo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
  },
  compactContent: {
    flex: 1,
    marginLeft: 12,
  },
  compactTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  compactCompany: {
    fontSize: 13,
    marginTop: 2,
  },
  compactSalary: {
    fontSize: 14,
    fontWeight: '600',
  },
});