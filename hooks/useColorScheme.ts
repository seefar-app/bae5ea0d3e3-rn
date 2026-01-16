import { useColorScheme as useRNColorScheme } from 'react-native';
import { ColorScheme } from '@/constants/Colors';

export function useColorScheme(): ColorScheme {
  return useRNColorScheme() ?? 'light';
}