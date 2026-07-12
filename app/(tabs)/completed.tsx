import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, LayoutAnimation, StyleSheet } from "react-native";

import { BudgetSummary } from "@/components/budget-summary";
import { EmptyState } from "@/components/empty-state";
import { ThemedView } from "@/components/themed";
import { WishItemRow } from "@/components/wish-item-row";
import { useWishlist } from "@/context/wishlist-context";
import { WishItem } from "@/types/wishlist";
import { showWishActionSheet } from "@/utils/action-sheet";
import { cancelWishReminder } from "@/utils/reminders";

export default function CompletedScreen() {
  const { items, setCompleted, deleteItem } = useWishlist();
  const { t } = useTranslation();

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

  const handleDeleteItem = (item: WishItem) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    cancelWishReminder(item);
    deleteItem(item.id);
  };

  const handlePressItem = (item: WishItem) => {
    showWishActionSheet({
      title: item.title,
      restoreLabel: t("completed.restoreAction"),
      deleteLabel: t("common.delete"),
      cancelLabel: t("common.cancel"),
      onRestore: () => handleRestore(item),
      onDelete: () => handleDeleteItem(item),
    });
  };

  return (
    <ThemedView style={styles.flex}>
      <BudgetSummary label={t("completed.totalSpent")} total={totalSpent} />

      <FlatList
        data={completedItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WishItemRow
            item={item}
            onPress={handlePressItem}
            onToggleComplete={() => handleRestore(item)}
            onDelete={handleDeleteItem}
          />
        )}
        contentContainerStyle={completedItems.length === 0 && styles.flex}
        ListEmptyComponent={
          <EmptyState
            icon="checkmark-done-outline"
            title={t("completed.emptyTitle")}
            subtitle={t("completed.emptySubtitle")}
          />
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
