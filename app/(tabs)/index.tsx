import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  LayoutAnimation,
  Platform,
  StyleSheet,
  UIManager,
} from "react-native";

import { BudgetSummary } from "@/components/budget-summary";
import { EmptyState } from "@/components/empty-state";
import { Fab } from "@/components/fab";
import { PriorityFilter, PriorityFilterBar } from "@/components/priority-filter-bar";
import { SortBar } from "@/components/sort-bar";
import { ThemedView } from "@/components/themed";
import { WishItemRow } from "@/components/wish-item-row";
import { useSettings } from "@/context/settings-context";
import { useWishlist } from "@/context/wishlist-context";
import { SortOption, WishItem } from "@/types/wishlist";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function sortItems(items: WishItem[], sort: SortOption): WishItem[] {
  const sorted = [...items].sort((a, b) => {
    if (sort.field === "date") {
      return a.createdAt.getTime() - b.createdAt.getTime();
    }
    return (a.price ?? 0) - (b.price ?? 0);
  });
  return sort.direction === "desc" ? sorted.reverse() : sorted;
}

export default function WishlistScreen() {
  const { items, setCompleted } = useWishlist();
  const { budgetLimit } = useSettings();
  const [sort, setSort] = useState<SortOption>({ field: "date", direction: "desc" });
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");

  const activeItems = useMemo(() => items.filter((item) => !item.isCompleted), [items]);
  const filteredItems = useMemo(
    () =>
      priorityFilter === "all"
        ? activeItems
        : activeItems.filter((item) => item.priority === priorityFilter),
    [activeItems, priorityFilter]
  );
  const sortedItems = useMemo(() => sortItems(filteredItems, sort), [filteredItems, sort]);
  const totalEstimatedCost = useMemo(
    () => activeItems.reduce((sum, item) => sum + (item.price ?? 0), 0),
    [activeItems]
  );

  const handleToggleComplete = (item: WishItem) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setCompleted(item.id, true);
  };

  const handlePressItem = (item: WishItem) => {
    router.push({ pathname: "/wish-modal", params: { id: item.id } });
  };

  return (
    <ThemedView style={styles.flex}>
      <BudgetSummary
        label="Total Estimated Cost"
        total={totalEstimatedCost}
        budgetLimit={budgetLimit}
      />
      {activeItems.length > 0 && (
        <>
          <SortBar value={sort} onChange={setSort} />
          <PriorityFilterBar value={priorityFilter} onChange={setPriorityFilter} />
        </>
      )}

      <FlatList
        data={sortedItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WishItemRow
            item={item}
            onPress={handlePressItem}
            onToggleComplete={handleToggleComplete}
          />
        )}
        contentContainerStyle={sortedItems.length === 0 && styles.flex}
        ListEmptyComponent={
          activeItems.length === 0 ? (
            <EmptyState
              icon="heart-outline"
              title="Your wishlist is empty"
              subtitle="Tap the + button to add something you'd love to get."
            />
          ) : (
            <EmptyState
              icon="funnel-outline"
              title="No matching items"
              subtitle="Try a different priority filter."
            />
          )
        }
      />

      <Fab onPress={() => router.push({ pathname: "/wish-modal", params: {} })} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
