import { colors } from "../constants/theme";
import { useColorScheme } from './use-color-theme';
// Light and Dark mode Function
export function useTheme() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? 'dark' : 'light';

  return colors[theme];
}
