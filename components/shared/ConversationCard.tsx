import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Conversation } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { Avatar } from '@/components/ui/Avatar';
import { formatDistanceToNow } from 'date-fns';

interface ConversationCardProps {
  conversation: Conversation;
  index?: number;
  onPress: () => void;
}

export function ConversationCard({
  conversation,
  index = 0,
  onPress,
}: ConversationCardProps) {
  const { colors } = useTheme();
  const otherParticipant = conversation.participants[0];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <Animated.View entering={FadeInRight.delay(index * 50).duration(300)}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: pressed ? colors.primaryLight : colors.surface,
            borderColor: colors.borderLight,
          },
        ]}
      >
        <Avatar
          source={otherParticipant?.avatar}
          name={otherParticipant?.name}
          size="md"
          showStatus
          isOnline={Math.random() > 0.5}
        />

        <View style={styles.content}>
          <View style={styles.header}>
            <Text
              style={[styles.name, { color: colors.text }]}
              numberOfLines={1}
            >
              {otherParticipant?.name}
            </Text>
            <Text style={[styles.time, { color: colors.textMuted }]}>
              {formatDistanceToNow(conversation.lastMessageTime, { addSuffix: false })}
            </Text>
          </View>

          {conversation.job && (
            <Text
              style={[styles.jobTitle, { color: colors.primary }]}
              numberOfLines={1}
            >
              Re: {conversation.job.title}
            </Text>
          )}

          <Text
            style={[
              styles.message,
              {
                color: conversation.unreadCount > 0
                  ? colors.text
                  : colors.textSecondary,
                fontWeight: conversation.unreadCount > 0 ? '500' : '400',
              },
            ]}
            numberOfLines={1}
          >
            {conversation.lastMessage?.text}
          </Text>
        </View>

        {conversation.unreadCount > 0 && (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Text style={styles.badgeText}>{conversation.unreadCount}</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  time: {
    fontSize: 12,
    marginLeft: 8,
  },
  jobTitle: {
    fontSize: 12,
    marginTop: 2,
  },
  message: {
    fontSize: 14,
    marginTop: 4,
  },
  badge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
});