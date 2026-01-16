import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'muted' | 'title' | 'subtitle' | 'caption';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({
  style,
  variant = 'default',
  weight = 'normal',
  ...props
}: ThemedTextProps) {
  const { colors } = useTheme();

  const textColor = {
    default: colors.text,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    title: colors.text,
    subtitle: colors.textSecondary,
    caption: colors.textMuted,
  }[variant];

  const fontSize = {
    default: 16,
    secondary: 14,
    muted: 14,
    title: 28,
    subtitle: 18,
    caption: 12,
  }[variant];

  const fontWeight = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  }[weight];

  return (
    <Text
      style={[
        { color: textColor, fontSize, fontWeight },
        variant === 'title' && styles.title,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  title: {
    letterSpacing: -0.5,
  },
});