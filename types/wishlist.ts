import { WishPriority } from "@/constants/priority";

/** The set of categories a wish can be tagged with. */
export type WishCategory = "Tech" | "Clothes" | "Gift" | "Books" | "Other";

export const WISH_CATEGORIES: WishCategory[] = [
  "Tech",
  "Clothes",
  "Gift",
  "Books",
  "Other",
];

/** A single wishlist entry. */
export interface WishItem {
  id: string;
  title: string;
  price?: number;
  imageUrl?: string;
  linkUrl?: string;
  category?: WishCategory;
  priority?: WishPriority;
  /** Emoji chosen to represent the item when no photo is attached. */
  icon?: string;
  createdAt: Date;
  isCompleted: boolean;
}

/** Shape persisted to AsyncStorage (Date is serialized as an ISO string). */
export type StoredWishItem = Omit<WishItem, "createdAt"> & {
  createdAt: string;
};

export type SortField = "date" | "price";
export type SortDirection = "asc" | "desc";

export interface SortOption {
  field: SortField;
  direction: SortDirection;
}
