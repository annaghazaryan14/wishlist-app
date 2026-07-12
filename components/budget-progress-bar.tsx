import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed";
import { useThemeColor } from "@/hooks/use-theme-color";
import { formatPrice } from "@/utils/format";

interface BudgetProgressBarProps {
  total: number;
  limit: number;
  currencySymbol: string;
}

/** Visual bar showing how much of a budget limit the wishlist total currently takes up. */
export function BudgetProgressBar({ total, limit, currencySymbol }: BudgetProgressBarProps) {
  const track = useThemeColor("border");
  const tint = useThemeColor("tint");
  const warning = useThemeColor("warning");
  const danger = useThemeColor("danger");

  const ratio = limit > 0 ? total / limit : 0;
  const barColor = ratio >= 1 ? danger : ratio >= 0.8 ? warning : tint;
  const widthPercent = `${Math.min(Math.max(ratio, 0), 1) * 100}%` as const;

  const caption =
    ratio >= 1
      ? `${formatPrice(total - limit, currencySymbol)} over your ${formatPrice(limit, currencySymbol)} budget`
      : `${Math.round(ratio * 100)}% of ${formatPrice(limit, currencySymbol)} budget used`;

  return (
    <View style={styles.container}>
      <View style={[styles.track, { backgroundColor: track }]}>
        <View style={[styles.fill, { width: widthPercent, backgroundColor: barColor }]} />
      </View>
      <ThemedText variant="secondary" style={[styles.caption, ratio >= 1 && { color: danger }]}>
        {caption}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    gap: 6,
  },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 4,
  },
  caption: {
    fontSize: 12,
    fontWeight: "600",
  },
});
