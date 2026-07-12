/** Priority levels a wish can be tagged with. */
export type WishPriority = "High" | "Medium" | "Low";

export interface PriorityOption {
  value: WishPriority;
  emoji: string;
  label: string;
}

export const PRIORITY_OPTIONS: PriorityOption[] = [
  { value: "High", emoji: "🔥", label: "High" },
  { value: "Medium", emoji: "⚡", label: "Medium" },
  { value: "Low", emoji: "☁️", label: "Low" },
];

export function priorityEmoji(priority?: WishPriority): string | undefined {
  return PRIORITY_OPTIONS.find((option) => option.value === priority)?.emoji;
}
