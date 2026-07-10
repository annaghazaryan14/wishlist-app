import { Text, TextProps, View, ViewProps } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type ThemedViewProps = ViewProps & {
  variant?: "background" | "card";
};

/** View that automatically follows the system background/card color. */
export function ThemedView({ style, variant = "background", ...rest }: ThemedViewProps) {
  const scheme = useColorScheme() ?? "light";
  const backgroundColor = Colors[scheme][variant === "card" ? "card" : "background"];
  return <View style={[{ backgroundColor }, style]} {...rest} />;
}

type ThemedTextProps = TextProps & {
  variant?: "primary" | "secondary" | "tint" | "danger";
};

/** Text that automatically follows the system text color. */
export function ThemedText({ style, variant = "primary", ...rest }: ThemedTextProps) {
  const scheme = useColorScheme() ?? "light";
  const colorMap = {
    primary: Colors[scheme].text,
    secondary: Colors[scheme].textSecondary,
    tint: Colors[scheme].tint,
    danger: Colors[scheme].danger,
  } as const;
  return <Text style={[{ color: colorMap[variant] }, style]} {...rest} />;
}
