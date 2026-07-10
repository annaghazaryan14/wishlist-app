import uuid from "react-native-uuid";

/** Generates a unique id for a new wishlist item. */
export function generateId(): string {
  return uuid.v4() as string;
}
