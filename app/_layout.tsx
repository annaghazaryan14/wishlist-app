import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { WishlistProvider } from "@/context/wishlist-context";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const scheme = useColorScheme() ?? "light";
  const colors = Colors[scheme];

  const navigationTheme = {
    ...(scheme === "dark" ? DarkTheme : DefaultTheme),
    colors: {
      ...(scheme === "dark" ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      primary: colors.tint,
    },
  };

  return (
    <SafeAreaProvider>
      <WishlistProvider>
        <ThemeProvider value={navigationTheme}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="wish-modal"
              options={{
                presentation: "modal",
                animation: "slide_from_bottom",
              }}
            />
          </Stack>
          <StatusBar style={scheme === "dark" ? "light" : "dark"} />
        </ThemeProvider>
      </WishlistProvider>
    </SafeAreaProvider>
  );
}
