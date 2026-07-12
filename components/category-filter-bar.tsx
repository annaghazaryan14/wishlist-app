import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed";
import { useThemeColor } from "@/hooks/use-theme-color";
import { WISH_CATEGORIES, WishCategory } from "@/types/wishlist";

export type CategoryFilter = WishCategory | "all";

interface CategoryFilterBarProps {
  value: CategoryFilter;
  onChange: (next: CategoryFilter) => void;
}

/** Row of pills for filtering the wishlist down to a single category. */
export function CategoryFilterBar({ value, onChange }: CategoryFilterBarProps) {
  const { t } = useTranslation();
  const tint = useThemeColor("tint");
  const border = useThemeColor("border");
  const textSecondary = useThemeColor("textSecondary");

  const options: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: t("common.all") },
    ...WISH_CATEGORIES.map((category) => ({
      value: category,
      label: t(`category.${category}`),
    })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <ThemedText variant="secondary" style={styles.prefix}>
        {t("categoryFilter.prefix")}
      </ThemedText>
      {options.map((option) => {
        const active = value === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            hitSlop={8}
            style={[
              styles.pill,
              { borderColor: active ? tint : border },
              active && { backgroundColor: tint + "1A" },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Filter by ${option.label}`}
            accessibilityState={{ selected: active }}
          >
            <ThemedText style={[styles.pillLabel, { color: active ? tint : textSecondary }]}>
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
  pill: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
});
