import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { Application } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { Badge } from '@/components/ui/Badge';
import { formatDistanceToNow } from 'date-fns';

interface ApplicationCardProps {
  application: Application;
  index?: number;
}

const statusLabels: Record<string, string> = {
  applied: 'Applied',
  viewed: 'Viewed',
  shortlisted: 'Shortlisted',
  interview_scheduled: 'Interview',
  rejected: 'Rejected',
  offered: 'Offer Received',
  accepted: 'Accepted',
  withdrawn: 'Withdrawn',
};

export function ApplicationCard({ application, index = 0 }: ApplicationCardProps) {
  const { colors, colorScheme } = useTheme();
  const router = useRouter();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (application.job) {
      router.push(`/job/${application.jobId}`);
    }
  };

  return (
    <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
      <Pressable
        onPress={handlePress}
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.header}>
          <Image
            source={{ uri: application.job?.recruiter?.companyLogo }}
            style={styles.logo}
            contentFit="cover"
          />
          <View style={styles.headerInfo}>
            <Text
              style={[styles.title, { color: colors.text }]}
              numberOfLines={1}
            >
              {application.job?.title}
            </Text>
            <Text style={[styles.company, { color: colors.textSecondary }]}>
              {application.job?.recruiter?.companyName}
            </Text>
          </View>
          <Badge
            label={statusLabels[application.status]}
            variant="status"
            status={application.status}
            size="sm"
          />
        </View>

        <View style={[styles.timeline, { borderLeftColor: colors.border }]}>
          <View style={styles.timelineItem}>
            <View
              style={[
                styles.timelineDot,
                { backgroundColor: colors.primary },
              ]}
            />
            <Text style={[styles.timelineText, { color: colors.textSecondary }]}>
              Applied {formatDistanceToNow(application.appliedAt, { addSuffix: true })}
            </Text>
          </View>
          {application.status !== 'applied' && (
            <View style={styles.timelineItem}>
              <View
                style={[
                  styles.timelineDot,
                  {
                    backgroundColor:
                      application.status === 'rejected'
                        ? colors.error
                        : colors.success,
                  },
                ]}
              />
              <Text style={[styles.timelineText, { color: colors.textSecondary }]}>
                {statusLabels[application.status]}{' '}
                {formatDistanceToNow(application.updatedAt, { addSuffix: true })}
              </Text>
            </View>
          )}
          {application.interviewDate && (
            <View style={styles.timelineItem}>
              <View
                style={[
                  styles.timelineDot,
                  { backgroundColor: colors.warning },
                ]}
              />
              <Text style={[styles.timelineText, { color: colors.warning }]}>
                Interview on {new Date(application.interviewDate).toLocaleDateString()}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerInfo}>
            <Ionicons
              name="location-outline"
              size={14}
              color={colors.textMuted}
            />
            <Text style={[styles.footerText, { color: colors.textMuted }]}>
              {application.job?.location}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  company: {
    fontSize: 13,
    marginTop: 2,
  },
  timeline: {
    marginTop: 16,
    marginLeft: 22,
    paddingLeft: 16,
    borderLeftWidth: 2,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    left: -20,
  },
  timelineText: {
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    marginLeft: 4,
  },
});