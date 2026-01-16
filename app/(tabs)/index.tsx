import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  RefreshControl,
  Pressable,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';
import { JobCard } from '@/components/shared/JobCard';
import { CandidateCard } from '@/components/shared/CandidateCard';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { SkeletonCard } from '@/components/ui/Skeleton';

const quickFilters = ['Remote', 'Full-time', 'Tech', '$100k+', 'Entry Level'];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors, colorScheme } = useTheme();
  const { user, jobSeekerProfile, recruiterProfile } = useAuthStore();
  const { jobs, featuredJobs, candidates, searchQuery, setSearchQuery } = useStore();

  const [refreshing, setRefreshing] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const isJobSeeker = user?.role === 'jobSeeker';

  const filteredJobs = useMemo(() => {
    let filtered = [...jobs];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.recruiter?.companyName.toLowerCase().includes(query) ||
          job.skills.some((s) => s.toLowerCase().includes(query))
      );
    }

    if (activeFilters.includes('Remote')) {
      filtered = filtered.filter((job) => job.isRemote);
    }
    if (activeFilters.includes('Full-time')) {
      filtered = filtered.filter((job) => job.jobType === 'full_time');
    }
    if (activeFilters.includes('Tech')) {
      filtered = filtered.filter((job) => job.industry === 'Technology');
    }
    if (activeFilters.includes('$100k+')) {
      filtered = filtered.filter((job) => job.salaryMin >= 100000);
    }
    if (activeFilters.includes('Entry Level')) {
      filtered = filtered.filter((job) => job.experienceLevel === 'entry');
    }

    return filtered;
  }, [jobs, searchQuery, activeFilters]);

  const filteredCandidates = useMemo(() => {
    if (!searchQuery) return candidates;

    const query = searchQuery.toLowerCase();
    return candidates.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.profile.headline.toLowerCase().includes(query) ||
        c.profile.skills.some((s) => s.toLowerCase().includes(query))
    );
  }, [candidates, searchQuery]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const toggleFilter = (filter: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={colors.gradient.primary}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Animated.View entering={FadeInDown.duration(400)} style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
            </View>
            <Avatar
              source={user?.avatar}
              name={user?.name}
              size="md"
              showStatus
              isOnline
            />
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Ionicons name="search" size={20} color={colors.textMuted} />
              <TextInput
                style={[styles.searchInput, { color: colors.text }]}
                placeholder={isJobSeeker ? 'Search jobs, companies...' : 'Search candidates, skills...'}
                placeholderTextColor={colors.textMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={20} color={colors.textMuted} />
                </Pressable>
              )}
            </View>
          </View>
        </Animated.View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
      >
        {/* Quick Filters */}
        {isJobSeeker && (
          <Animated.View entering={FadeInRight.delay(200).duration(400)}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersContainer}
            >
              {quickFilters.map((filter) => (
                <Pressable
                  key={filter}
                  onPress={() => toggleFilter(filter)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: activeFilters.includes(filter)
                        ? colors.primary
                        : colors.surface,
                      borderColor: activeFilters.includes(filter)
                        ? colors.primary
                        : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      {
                        color: activeFilters.includes(filter)
                          ? '#ffffff'
                          : colors.text,
                      },
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </Animated.View>
        )}

        {isJobSeeker ? (
          <>
            {/* Featured Jobs */}
            {featuredJobs.length > 0 && !searchQuery && (
              <Animated.View entering={FadeInDown.delay(300).duration(400)}>
                <View style={styles.sectionHeader}>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    Featured Opportunities
                  </Text>
                  <Pressable>
                    <Text style={[styles.seeAll, { color: colors.primary }]}>
                      See All
                    </Text>
                  </Pressable>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.featuredContainer}
                >
                  {featuredJobs.map((job, index) => (
                    <JobCard key={job.id} job={job} index={index} variant="featured" />
                  ))}
                </ScrollView>
              </Animated.View>
            )}

            {/* All Jobs */}
            <Animated.View
              entering={FadeInDown.delay(400).duration(400)}
              style={styles.section}
            >
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  {searchQuery ? 'Search Results' : 'Recommended For You'}
                </Text>
                <Badge
                  label={`${filteredJobs.length} jobs`}
                  variant="info"
                  size="sm"
                />
              </View>
              {filteredJobs.map((job, index) => (
                <JobCard key={job.id} job={job} index={index} />
              ))}
            </Animated.View>
          </>
        ) : (
          /* Recruiter View - Candidates */
          <Animated.View
            entering={FadeInDown.delay(300).duration(400)}
            style={styles.section}
          >
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {searchQuery ? 'Search Results' : 'Top Candidates'}
              </Text>
              <Badge
                label={`${filteredCandidates.length} found`}
                variant="info"
                size="sm"
              />
            </View>
            {filteredCandidates.map((candidate, index) => (
              <CandidateCard key={candidate.id} candidate={candidate} index={index} />
            ))}
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    color: '#ffffff',
  },
  filtersContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  featuredContainer: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
});