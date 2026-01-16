import { View, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'surface' | 'elevated';
}

export function ThemedView({ style, variant = 'default', ...props }: ThemedViewProps) {
  const { colors } = useTheme();
  
  const backgroundColor = {
    default: colors.background,
    surface: colors.surface,
    elevated: colors.surfaceElevated,
  }[variant];

  return <View style={[{ backgroundColor }, style]} {...props} />;
}