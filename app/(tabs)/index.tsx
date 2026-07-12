import { router } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  FlatList,
  LayoutAnimation,
  Platform,
  Share,
  StyleSheet,
  UIManager,
} from "react-native";

import { BudgetSummary } from "@/components/budget-summary";
import { CategoryFilter, CategoryFilterBar } from "@/components/category-filter-bar";
import { EmptyState } from "@/components/empty-state";
import { Fab } from "@/components/fab";
import { PriorityFilter, PriorityFilterBar } from "@/components/priority-filter-bar";
import { SortBar } from "@/components/sort-bar";
import { ThemedView } from "@/components/themed";
import { WishItemRow } from "@/components/wish-item-row";
import { useSettings } from "@/context/settings-context";
import { useWishlist } from "@/context/wishlist-context";
import { cancelWishReminder } from "@/utils/reminders";
import { SortOption, WishItem } from "@/types/wishlist";
import { buildWishlistShareText } from "@/utils/share";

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
  const { items, setCompleted, deleteItem } = useWishlist();
  const { budgetLimit, currencySymbol } = useSettings();
  const { t } = useTranslation();
  const [sort, setSort] = useState<SortOption>({ field: "date", direction: "desc" });
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");

  const activeItems = useMemo(() => items.filter((item) => !item.isCompleted), [items]);
  const filteredItems = useMemo(
    () =>
      activeItems.filter(
        (item) =>
          (priorityFilter === "all" || item.priority === priorityFilter) &&
          (categoryFilter === "all" || item.category === categoryFilter)
      ),
    [activeItems, priorityFilter, categoryFilter]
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

  const handleDeleteItem = (item: WishItem) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    cancelWishReminder(item);
    deleteItem(item.id);
  };

  const handleShare = async () => {
    const message = buildWishlistShareText(activeItems, totalEstimatedCost, {
      heading: t("wishlist.shareHeading"),
      totalLabel: t("wishlist.shareTotal"),
      emptyMessage: t("wishlist.shareEmpty"),
      footer: t("wishlist.shareFooter"),
      currencySymbol,
      categoryLabel: (category) => t(`category.${category}`),
      priorityLabel: (priority) => t(`priority.${priority}`),
    });

    try {
      await Share.share({ message });
    } catch {
      Alert.alert(t("wishlist.shareFailedTitle"), message);
    }
  };

  return (
    <ThemedView style={styles.flex}>
      <BudgetSummary
        title={t("wishlist.title")}
        onShare={handleShare}
        shareAccessibilityLabel={t("wishlist.share")}
        label={t("wishlist.totalEstimatedCost")}
        total={totalEstimatedCost}
        budgetLimit={budgetLimit}
      />
      {activeItems.length > 0 && (
        <>
          <SortBar value={sort} onChange={setSort} />
          <PriorityFilterBar value={priorityFilter} onChange={setPriorityFilter} />
          <CategoryFilterBar value={categoryFilter} onChange={setCategoryFilter} />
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
            onDelete={handleDeleteItem}
          />
        )}
        contentContainerStyle={sortedItems.length === 0 && styles.flex}
        ListEmptyComponent={
          activeItems.length === 0 ? (
            <EmptyState
              icon="heart-outline"
              title={t("wishlist.emptyTitle")}
              subtitle={t("wishlist.emptySubtitle")}
            />
          ) : (
            <EmptyState
              icon="funnel-outline"
              title={t("wishlist.noMatchTitle")}
              subtitle={t("wishlist.noMatchSubtitle")}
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
