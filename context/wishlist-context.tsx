import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { WishItem } from "@/types/wishlist";
import { generateId } from "@/utils/id";
import { loadWishItems, saveWishItems } from "@/utils/storage";

/** Fields a user can supply when creating or editing a wish. */
export type WishInput = Omit<WishItem, "id" | "createdAt" | "isCompleted">;

interface WishlistContextValue {
  items: WishItem[];
  isLoading: boolean;
  addItem: (input: WishInput) => void;
  updateItem: (id: string, input: WishInput) => void;
  deleteItem: (id: string) => void;
  setCompleted: (id: string, isCompleted: boolean) => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<WishItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load persisted items once on mount.
  useEffect(() => {
    loadWishItems()
      .then(setItems)
      .finally(() => setIsLoading(false));
  }, []);

  // Persist any change to items, skipping the initial load.
  useEffect(() => {
    if (isLoading) return;
    saveWishItems(items);
  }, [items, isLoading]);

  const addItem = useCallback((input: WishInput) => {
    const newItem: WishItem = {
      ...input,
      id: generateId(),
      createdAt: new Date(),
      isCompleted: false,
    };
    setItems((prev) => [newItem, ...prev]);
  }, []);

  const updateItem = useCallback((id: string, input: WishInput) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...input } : item))
    );
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const setCompleted = useCallback((id: string, isCompleted: boolean) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isCompleted } : item))
    );
  }, []);

  const value = useMemo(
    () => ({ items, isLoading, addItem, updateItem, deleteItem, setCompleted }),
    [items, isLoading, addItem, updateItem, deleteItem, setCompleted]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

/** Access the wishlist store. Must be used within a WishlistProvider. */
export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}
