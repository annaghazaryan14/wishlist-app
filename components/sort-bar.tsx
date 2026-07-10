import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed";
import { useThemeColor } from "@/hooks/use-theme-color";
import { SortField, SortOption } from "@/types/wishlist";

interface SortBarProps {
  value: SortOption;
  onChange: (next: SortOption) => void;
}

const FIELD_LABELS: Record<SortField, string> = {
  date: "Date Added",
  price: "Price",
};

/** Controls for sorting the wishlist by date or price, ascending/descending. */
export function SortBar({ value, onChange }: SortBarProps) {
  const tint = useThemeColor("tint");
  const border = useThemeColor("border");
  const textSecondary = useThemeColor("textSecondary");

  const handlePress = (field: SortField) => {
    if (value.field === field) {
      onChange({ field, direction: value.direction === "asc" ? "desc" : "asc" });
    } else {
      // Sensible default direction per field: newest first, cheapest first.
      onChange({ field, direction: field === "date" ? "desc" : "asc" });
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText variant="secondary" style={styles.prefix}>
        Sort by
      </ThemedText>
      {(["date", "price"] as SortField[]).map((field) => {
        const active = value.field === field;
        return (
          <Pressable
            key={field}
            onPress={() => handlePress(field)}
            hitSlop={8}
            style={[
              styles.chip,
              { borderColor: active ? tint : border },
              active && { backgroundColor: tint + "1A" },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Sort by ${FIELD_LABELS[field]}`}
            accessibilityState={{ selected: active }}
          >
            <ThemedText
              style={[styles.chipLabel, { color: active ? tint : textSecondary }]}
            >
              {FIELD_LABELS[field]}
            </ThemedText>
            {active && (
              <Ionicons
                name={value.direction === "asc" ? "arrow-up" : "arrow-down"}
                size={14}
                color={tint}
                style={styles.chipIcon}
              />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 8,
  },
  prefix: {
    fontSize: 13,
    marginRight: 2,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  chipIcon: {
    marginLeft: 4,
  },
});
