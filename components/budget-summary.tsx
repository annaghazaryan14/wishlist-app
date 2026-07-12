import { StyleSheet, View } from "react-native";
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
}

/** Sticky banner summarizing a monetary total (estimated cost or amount spent). */
export function BudgetSummary({ label, total, budgetLimit }: BudgetSummaryProps) {
  const border = useThemeColor("border");
  const tint = useThemeColor("tint");
  const { currencySymbol } = useSettings();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      variant="card"
      style={[styles.container, { paddingTop: insets.top + 16, borderBottomColor: border }]}
    >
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
