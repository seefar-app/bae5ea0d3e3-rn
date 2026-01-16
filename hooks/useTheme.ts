import { useColorScheme } from 'react-native';
import { Colors, ThemeColors, ColorScheme } from '@/constants/Colors';

export function useTheme(): { colors: ThemeColors; colorScheme: ColorScheme } {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  return { colors, colorScheme };
}