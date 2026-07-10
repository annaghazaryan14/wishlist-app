import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed";
import { useThemeColor } from "@/hooks/use-theme-color";

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
}

/** Friendly placeholder shown when a list has no items yet. */
export function EmptyState({ icon, title, subtitle }: EmptyStateProps) {
  const placeholderColor = useThemeColor("placeholder");

  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={56} color={placeholderColor} />
      <ThemedText style={styles.title}>{title}</ThemedText>
      <ThemedText variant="secondary" style={styles.subtitle}>
        {subtitle}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingTop: 80,
    gap: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
});
