import { useSettings } from "@/context/settings-context";

/** The app's active color scheme, driven by the user's Settings theme toggle. */
export function useColorScheme(): "light" | "dark" {
  const { themeMode } = useSettings();
  return themeMode;
}
