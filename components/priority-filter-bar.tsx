import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed";
import { PRIORITY_OPTIONS, WishPriority } from "@/constants/priority";
import { useThemeColor } from "@/hooks/use-theme-color";

export type PriorityFilter = WishPriority | "all";

interface PriorityFilterBarProps {
  value: PriorityFilter;
  onChange: (next: PriorityFilter) => void;
}

/** Row of chips for filtering the wishlist down to a single priority level. */
export function PriorityFilterBar({ value, onChange }: PriorityFilterBarProps) {
  const { t } = useTranslation();
  const tint = useThemeColor("tint");
  const border = useThemeColor("border");
  const textSecondary = useThemeColor("textSecondary");

  const options: { value: PriorityFilter; label: string }[] = [
    { value: "all", label: t("common.all") },
    ...PRIORITY_OPTIONS.map((option) => ({
      value: option.value,
      label: `${option.emoji} ${t(`priority.${option.value}`)}`,
    })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <ThemedText variant="secondary" style={styles.prefix}>
        {t("priorityFilter.prefix")}
      </ThemedText>
      {options.map((option) => {
        const active = value === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            hitSlop={8}
            style={[
              styles.chip,
              { borderColor: active ? tint : border },
              active && { backgroundColor: tint + "1A" },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Filter by ${option.label}`}
            accessibilityState={{ selected: active }}
          >
            <ThemedText style={[styles.chipLabel, { color: active ? tint : textSecondary }]}>
              {option.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 10,
    gap: 8,
  },
  prefix: {
    fontSize: 13,
    marginRight: 2,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
});
