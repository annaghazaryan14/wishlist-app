import { useMemo } from "react";
import { FlatList, LayoutAnimation, StyleSheet } from "react-native";

import { BudgetSummary } from "@/components/budget-summary";
import { EmptyState } from "@/components/empty-state";
import { ThemedView } from "@/components/themed";
import { WishItemRow } from "@/components/wish-item-row";
import { useWishlist } from "@/context/wishlist-context";
import { WishItem } from "@/types/wishlist";
import { showWishActionSheet } from "@/utils/action-sheet";

export default function CompletedScreen() {
  const { items, setCompleted, deleteItem } = useWishlist();

  const completedItems = useMemo(
    () =>
      items
        .filter((item) => item.isCompleted)
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
    [items]
  );

  const totalSpent = useMemo(
    () => completedItems.reduce((sum, item) => sum + (item.price ?? 0), 0),
    [completedItems]
  );

  const handleRestore = (item: WishItem) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setCompleted(item.id, false);
  };

  const handlePressItem = (item: WishItem) => {
    showWishActionSheet({
      title: item.title,
      onRestore: () => handleRestore(item),
      onDelete: () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        deleteItem(item.id);
      },
    });
  };

  return (
    <ThemedView style={styles.flex}>
      <BudgetSummary label="Total Amount Spent" total={totalSpent} />

      <FlatList
        data={completedItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WishItemRow
            item={item}
            onPress={handlePressItem}
            onToggleComplete={() => handleRestore(item)}
          />
        )}
        contentContainerStyle={completedItems.length === 0 && styles.flex}
        ListEmptyComponent={
          <EmptyState
            icon="checkmark-done-outline"
            title="Nothing completed yet"
            subtitle="Items you check off your wishlist will show up here."
          />
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
