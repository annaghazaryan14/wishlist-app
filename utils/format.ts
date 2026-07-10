/** Formats a number as a clean USD currency string, e.g. 99.9 -> "$99.90". */
export function formatPrice(price: number | undefined): string {
  if (price === undefined || Number.isNaN(price)) return "";
  return `$${price.toFixed(2)}`;
}

/** Parses free-form price input into a finite number, or undefined if empty/invalid. */
export function parsePriceInput(value: string): number | undefined {
  const trimmed = value.trim();
  if (trimmed === "") return undefined;
  const parsed = Number(trimmed.replace(/,/g, ""));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}
