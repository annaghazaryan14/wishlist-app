import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  UIManager,
  View,
  findNodeHandle,
} from "react-native";

import { ThemedText } from "@/components/themed";
import { PRIORITY_OPTIONS, WishPriority } from "@/constants/priority";
import { useThemeColor } from "@/hooks/use-theme-color";
import { SortField, SortOption, WISH_CATEGORIES, WishCategory } from "@/types/wishlist";

interface FilterSortBarProps {
  category: WishCategory | undefined;
  onCategoryChange: (category: WishCategory | undefined) => void;
  priority: WishPriority | undefined;
  onPriorityChange: (priority: WishPriority | undefined) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

type MenuKey = "category" | "priority" | "sort";

/** Compact row of rounded pills for filtering by category/priority and sorting; each opens a dropdown of options. */
export function FilterSortBar({
  category,
  onCategoryChange,
  priority,
  onPriorityChange,
  sort,
  onSortChange,
}: FilterSortBarProps) {
  const { t } = useTranslation();
  const tint = useThemeColor("tint");
  const border = useThemeColor("border");
  const text = useThemeColor("text");
  const textSecondary = useThemeColor("textSecondary");
  const card = useThemeColor("card");

  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const categoryRef = useRef<View>(null);
  const priorityRef = useRef<View>(null);
  const sortRef = useRef<View>(null);

  const sortLabels: Record<SortField, string> = {
    date: t("sort.date"),
    price: t("sort.price"),
  };

  const menuRefs: Record<MenuKey, React.RefObject<View | null>> = {
    category: categoryRef,
    priority: priorityRef,
    sort: sortRef,
  };

  const openMenuFor = (menu: MenuKey) => {
    const handle = findNodeHandle(menuRefs[menu].current);
    if (handle == null) return;
    UIManager.measureInWindow(handle, (x, y, _width, height) => {
      setMenuPosition({ top: y + height + 6, left: x });
      setOpenMenu(menu);
    });
  };

  const closeMenu = () => setOpenMenu(null);

  const handleSelectCategory = (next: WishCategory | undefined) => {
    onCategoryChange(next);
    closeMenu();
  };

  const handleSelectPriority = (next: WishPriority | undefined) => {
    onPriorityChange(next);
    closeMenu();
  };

  const handleSelectSort = (field: SortField) => {
    if (sort.field === field) {
      onSortChange({ field, direction: sort.direction === "asc" ? "desc" : "asc" });
    } else {
      onSortChange({ field, direction: field === "date" ? "desc" : "asc" });
    }
    closeMenu();
  };

  const categoryLabel = category ? t(`category.${category}`) : t("common.all");
  const priorityLabel = priority
    ? `${PRIORITY_OPTIONS.find((option) => option.value === priority)?.emoji ?? ""} ${t(`priority.${priority}`)}`.trim()
    : t("common.all");

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        style={styles.scroll}
      >
      <Pressable
        ref={categoryRef}
        onPress={() => openMenuFor("category")}
        style={[
          styles.pill,
          { borderColor: category ? tint : border },
          !!category && { backgroundColor: tint + "1A" },
        ]}
        accessibilityRole="button"
        accessibilityLabel={t("categoryFilter.prefix")}
        accessibilityState={{ expanded: openMenu === "category" }}
      >
        <ThemedText
          numberOfLines={1}
          style={[styles.pillLabel, { color: category ? tint : text }]}
        >
          {categoryLabel}
        </ThemedText>
        <Ionicons
          name="chevron-down"
          size={14}
          color={category ? tint : textSecondary}
        />
      </Pressable>

      <Pressable
        ref={priorityRef}
        onPress={() => openMenuFor("priority")}
        style={[
          styles.pill,
          { borderColor: priority ? tint : border },
          !!priority && { backgroundColor: tint + "1A" },
        ]}
        accessibilityRole="button"
        accessibilityLabel={t("priorityFilter.prefix")}
        accessibilityState={{ expanded: openMenu === "priority" }}
      >
        <ThemedText
          numberOfLines={1}
          style={[styles.pillLabel, { color: priority ? tint : text }]}
        >
          {priorityLabel}
        </ThemedText>
        <Ionicons
          name="chevron-down"
          size={14}
          color={priority ? tint : textSecondary}
        />
      </Pressable>

      <Pressable
        ref={sortRef}
        onPress={() => openMenuFor("sort")}
        style={[styles.pill, { borderColor: border }]}
        accessibilityRole="button"
        accessibilityLabel={t("sort.prefix")}
        accessibilityState={{ expanded: openMenu === "sort" }}
      >
        <Ionicons
          name={sort.direction === "asc" ? "arrow-up" : "arrow-down"}
          size={13}
          color={tint}
          style={styles.pillIconLeft}
        />
        <ThemedText numberOfLines={1} style={[styles.pillLabel, { color: text }]}>
          {sortLabels[sort.field]}
        </ThemedText>
        <Ionicons name="chevron-down" size={14} color={textSecondary} />
      </Pressable>
      </ScrollView>

      <Modal
        visible={openMenu !== null}
        transparent
        animationType="fade"
        onRequestClose={closeMenu}
      >
        <Pressable style={styles.backdrop} onPress={closeMenu}>
          <View
            style={[
              styles.menu,
              { top: menuPosition.top, left: menuPosition.left, borderColor: border, backgroundColor: card },
            ]}
          >
            {openMenu === "category" && (
              <>
                <Pressable
                  style={styles.menuItem}
                  onPress={() => handleSelectCategory(undefined)}
                  accessibilityRole="button"
                >
                  <ThemedText
                    style={[styles.menuItemText, !category && { color: tint, fontWeight: "700" }]}
                  >
                    {t("common.all")}
                  </ThemedText>
                  {!category && <Ionicons name="checkmark" size={16} color={tint} />}
                </Pressable>
                {WISH_CATEGORIES.map((option) => (
                  <Pressable
                    key={option}
                    style={styles.menuItem}
                    onPress={() => handleSelectCategory(option)}
                    accessibilityRole="button"
                  >
                    <ThemedText
                      style={[
                        styles.menuItemText,
                        category === option && { color: tint, fontWeight: "700" },
                      ]}
                    >
                      {t(`category.${option}`)}
                    </ThemedText>
                    {category === option && <Ionicons name="checkmark" size={16} color={tint} />}
                  </Pressable>
                ))}
              </>
            )}
            {openMenu === "priority" && (
              <>
                <Pressable
                  style={styles.menuItem}
                  onPress={() => handleSelectPriority(undefined)}
                  accessibilityRole="button"
                >
                  <ThemedText
                    style={[styles.menuItemText, !priority && { color: tint, fontWeight: "700" }]}
                  >
                    {t("common.all")}
                  </ThemedText>
                  {!priority && <Ionicons name="checkmark" size={16} color={tint} />}
                </Pressable>
                {PRIORITY_OPTIONS.map((option) => (
                  <Pressable
                    key={option.value}
                    style={styles.menuItem}
                    onPress={() => handleSelectPriority(option.value)}
                    accessibilityRole="button"
                  >
                    <ThemedText
                      style={[
                        styles.menuItemText,
                        priority === option.value && { color: tint, fontWeight: "700" },
                      ]}
                    >
                      {option.emoji} {t(`priority.${option.value}`)}
                    </ThemedText>
                    {priority === option.value && (
                      <Ionicons name="checkmark" size={16} color={tint} />
                    )}
                  </Pressable>
                ))}
              </>
            )}
            {openMenu === "sort" &&
              (["date", "price"] as SortField[]).map((field) => (
                <Pressable
                  key={field}
                  style={styles.menuItem}
                  onPress={() => handleSelectSort(field)}
                  accessibilityRole="button"
                >
                  <ThemedText
                    style={[
                      styles.menuItemText,
                      sort.field === field && { color: tint, fontWeight: "700" },
                    ]}
                  >
                    {sortLabels[field]}
                  </ThemedText>
                  {sort.field === field && (
                    <Ionicons
                      name={sort.direction === "asc" ? "arrow-up" : "arrow-down"}
                      size={16}
                      color={tint}
                    />
                  )}
                </Pressable>
              ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 4,
  },
  pillIconLeft: {
    marginRight: 2,
  },
  pillLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  backdrop: {
    flex: 1,
  },
  menu: {
    position: "absolute",
    minWidth: 160,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 12,
  },
  menuItemText: {
    fontSize: 14,
  },
});
