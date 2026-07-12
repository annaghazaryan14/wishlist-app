/** Currencies the user can display totals and prices in. */
export type CurrencyCode = "USD" | "EUR" | "AMD";

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  label: string;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "AMD", symbol: "֏", label: "Armenian Dram" },
];

export const DEFAULT_CURRENCY: CurrencyCode = "USD";

export function currencySymbolFor(code: CurrencyCode): string {
  return CURRENCY_OPTIONS.find((option) => option.code === code)?.symbol ?? "$";
}
