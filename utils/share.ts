import { WishItem } from "@/types/wishlist";
import { formatPrice } from "@/utils/format";

interface ShareSummaryOptions {
  heading: string;
  totalLabel: string;
  emptyMessage: string;
  footer: string;
  currencySymbol: string;
  categoryLabel: (category: string) => string;
  priorityLabel: (priority: string) => string;
}

/** Builds a friendly, shareable text summary of active wishlist items and their total cost. */
export function buildWishlistShareText(
  items: WishItem[],
  total: number,
  options: ShareSummaryOptions
): string {
  if (items.length === 0) {
    return [options.heading, "", options.emptyMessage, "", options.footer].join("\n");
  }

  const lines = items.map((item, index) => {
    const price =
      item.price !== undefined ? formatPrice(item.price, options.currencySymbol) : "—";
    const tags = [
      item.category ? options.categoryLabel(item.category) : undefined,
      item.priority ? options.priorityLabel(item.priority) : undefined,
    ].filter((tag): tag is string => !!tag);
    const tagText = tags.length > 0 ? ` [${tags.join(", ")}]` : "";
    return `${index + 1}. ${item.title} — ${price}${tagText}`;
  });

  return [
    options.heading,
    "",
    ...lines,
    "",
    `${options.totalLabel}: ${formatPrice(total, options.currencySymbol)}`,
    "",
    options.footer,
  ].join("\n");
}
