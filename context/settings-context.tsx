import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  CurrencyCode,
  currencySymbolFor,
  DEFAULT_CURRENCY,
} from "@/constants/currency";
import i18n, { LanguageCode, SUPPORTED_LANGUAGES } from "@/localization/i18n";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "@wishlist/settings";
const DEFAULT_THEME_MODE: ThemeMode = "light";

function isSupportedLanguage(code: unknown): code is LanguageCode {
  return typeof code === "string" && (SUPPORTED_LANGUAGES as readonly string[]).includes(code);
}

interface StoredSettings {
  themeMode: ThemeMode;
  currency: CurrencyCode;
  budgetLimit?: number;
  language?: LanguageCode;
}

interface SettingsContextValue {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  currencySymbol: string;
  /** Max budget the user wants their active wishlist total to stay under. Undefined = not set. */
  budgetLimit: number | undefined;
  setBudgetLimit: (limit: number | undefined) => void;
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: PropsWithChildren) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(DEFAULT_THEME_MODE);
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [budgetLimit, setBudgetLimitState] = useState<number | undefined>(undefined);
  const [language, setLanguageState] = useState<LanguageCode>(i18n.language as LanguageCode);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const parsed: Partial<StoredSettings> = JSON.parse(raw);
        if (parsed.themeMode === "light" || parsed.themeMode === "dark") {
          setThemeModeState(parsed.themeMode);
        }
        if (parsed.currency) setCurrencyState(parsed.currency);
        if (typeof parsed.budgetLimit === "number" && Number.isFinite(parsed.budgetLimit)) {
          setBudgetLimitState(parsed.budgetLimit);
        }
        if (isSupportedLanguage(parsed.language)) {
          setLanguageState(parsed.language);
          i18n.changeLanguage(parsed.language);
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const stored: StoredSettings = { themeMode, currency, budgetLimit, language };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [themeMode, currency, budgetLimit, language, isLoading]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
  }, []);

  const toggleThemeMode = useCallback(() => {
    setThemeModeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
  }, []);

  const setBudgetLimit = useCallback((limit: number | undefined) => {
    setBudgetLimitState(limit);
  }, []);

  const setLanguage = useCallback((next: LanguageCode) => {
    setLanguageState(next);
    i18n.changeLanguage(next);
  }, []);

  const value = useMemo(
    () => ({
      themeMode,
      setThemeMode,
      toggleThemeMode,
      currency,
      setCurrency,
      currencySymbol: currencySymbolFor(currency),
      budgetLimit,
      setBudgetLimit,
      language,
      setLanguage,
      isLoading,
    }),
    [
      themeMode,
      setThemeMode,
      toggleThemeMode,
      currency,
      setCurrency,
      budgetLimit,
      setBudgetLimit,
      language,
      setLanguage,
      isLoading,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

/** Access app-wide settings (theme + currency). Must be used within a SettingsProvider. */
export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within a SettingsProvider");
  return ctx;
}
