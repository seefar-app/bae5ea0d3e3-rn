import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Input } from '@/components/ui/Input';

interface SearchHeaderProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onFilterPress?: () => void;
  showFilter?: boolean;
}

export function SearchHeader({
  placeholder = 'Search...',
  value,
  onChangeText,
  onFilterPress,
  showFilter = true,
}: SearchHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const handleFilterPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onFilterPress?.();
  };

  return (
    <LinearGradient
      colors={colors.gradient.primary}
      style={[styles.container, { paddingTop: insets.top + 8 }]}
    >
      <View style={styles.content}>
        <View style={styles.inputContainer}>
          <Input
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            icon="search-outline"
            containerStyle={styles.input}
          />
        </View>
        {showFilter && (
          <Pressable
            onPress={handleFilterPress}
            style={[styles.filterButton, { backgroundColor: 'rgba(255,255,255,0.2)' }]}
          >
            <Ionicons name="options-outline" size={22} color="#ffffff" />
          </Pressable>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
  },
  input: {
    marginBottom: 0,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
});