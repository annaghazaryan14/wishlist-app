import AsyncStorage from "@react-native-async-storage/async-storage";

import { StoredWishItem, WishItem } from "@/types/wishlist";

const STORAGE_KEY = "@wishlist/items";

/** Loads persisted wishlist items, reviving `createdAt` back into a Date. */
export async function loadWishItems(): Promise<WishItem[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  const parsed: StoredWishItem[] = JSON.parse(raw);
  return parsed.map((item) => ({
    ...item,
    createdAt: new Date(item.createdAt),
  }));
}

/** Persists the full wishlist array, serializing `createdAt` to an ISO string. */
export async function saveWishItems(items: WishItem[]): Promise<void> {
  const serializable: StoredWishItem[] = items.map((item) => ({
    ...item,
    createdAt: item.createdAt.toISOString(),
  }));
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
}
