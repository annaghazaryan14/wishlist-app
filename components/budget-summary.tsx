import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BudgetProgressBar } from "@/components/budget-progress-bar";
import { ThemedText, ThemedView } from "@/components/themed";
import { useSettings } from "@/context/settings-context";
import { useThemeColor } from "@/hooks/use-theme-color";
import { formatPrice } from "@/utils/format";

interface BudgetSummaryProps {
  label: string;
  total: number;
  /** When set, renders a progress bar comparing `total` against this limit. */
  budgetLimit?: number;
  /** Screen title shown above the total, e.g. "Wishlist". Pairs with `onShare`. */
  title?: string;
  /** Renders a share icon in the top-right corner when provided (requires `title`). */
  onShare?: () => void;
  shareAccessibilityLabel?: string;
}

/** Sticky banner summarizing a monetary total (estimated cost or amount spent). */
export function BudgetSummary({
  label,
  total,
  budgetLimit,
  title,
  onShare,
  shareAccessibilityLabel,
}: BudgetSummaryProps) {
  const border = useThemeColor("border");
  const tint = useThemeColor("tint");
  const { currencySymbol } = useSettings();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      variant="card"
      style={[styles.container, { paddingTop: insets.top + 16, borderBottomColor: border }]}
    >
      {title && (
        <View style={styles.titleRow}>
          <ThemedText style={styles.screenTitle}>{title}</ThemedText>
          {onShare && (
            <Pressable
              onPress={onShare}
              hitSlop={10}
              style={({ pressed }) => pressed && styles.pressed}
              accessibilityRole="button"
              accessibilityLabel={shareAccessibilityLabel ?? "Share"}
            >
              <Ionicons name="share-outline" size={22} color={tint} />
            </Pressable>
          )}
        </View>
      )}
      <View>
        <ThemedText variant="secondary" style={styles.label}>
          {label}
        </ThemedText>
        <ThemedText style={[styles.total, { color: tint }]}>
          {formatPrice(total, currencySymbol)}
        </ThemedText>
      </View>
      {budgetLimit !== undefined && budgetLimit > 0 && (
        <BudgetProgressBar total={total} limit={budgetLimit} currencySymbol={currencySymbol} />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.6,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  total: {
    fontSize: 28,
    fontWeight: "700",
  },
});
