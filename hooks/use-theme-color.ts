import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type ColorName = keyof typeof Colors.light & keyof typeof Colors.dark;

/** Resolves a themed color for the current system color scheme. */
export function useThemeColor(colorName: ColorName): string {
  const scheme = useColorScheme() ?? "light";
  return Colors[scheme][colorName];
}
