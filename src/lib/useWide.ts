import { useWindowDimensions } from 'react-native';

// Masaüstü / geniş ekran eşiği
export const WIDE_BREAKPOINT = 900;

export function useWide() {
  const { width } = useWindowDimensions();
  return width >= WIDE_BREAKPOINT;
}
