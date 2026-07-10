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
import { SortBar } from "@/components/sort-bar";
import { ThemedView } from "@/components/themed";
import { WishItemRow } from "@/components/wish-item-row";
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
  const [sort, setSort] = useState<SortOption>({ field: "date", direction: "desc" });

  const activeItems = useMemo(() => items.filter((item) => !item.isCompleted), [items]);
  const sortedItems = useMemo(() => sortItems(activeItems, sort), [activeItems, sort]);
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
      <BudgetSummary label="Total Estimated Cost" total={totalEstimatedCost} />
      {sortedItems.length > 0 && <SortBar value={sort} onChange={setSort} />}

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
          <EmptyState
            icon="heart-outline"
            title="Your wishlist is empty"
            subtitle="Tap the + button to add something you'd love to get."
          />
        }
      />

      <Fab onPress={() => router.push({ pathname: "/wish-modal", params: {} })} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
