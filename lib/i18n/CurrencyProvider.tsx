"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export type CurrencyMode = "THB" | "USD" | "both";
export type MarketCurrency = "THB" | "USD";

const STORAGE_KEY = "origoform_currency";
const MANUAL_KEY = "origoform_currency_manual";

interface CurrencyContextValue {
  currency: CurrencyMode;
  marketCurrency: MarketCurrency;
  setCurrency: (next: CurrencyMode) => void;
  setMarketCurrency: (next: MarketCurrency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "USD",
  marketCurrency: "USD",
  setCurrency: () => {},
  setMarketCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const { lang, mounted } = useLanguage();
  const [currency, setCurrencyState] = useState<CurrencyMode>("USD");
  const [manualOverride, setManualOverride] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("currency")?.toUpperCase();
      if (q === "THB" || q === "USD") {
        setCurrencyState(q);
        setManualOverride(true);
        window.localStorage.setItem(STORAGE_KEY, q);
        window.localStorage.setItem(MANUAL_KEY, "1");
        return;
      }
      const savedManual = window.localStorage.getItem(MANUAL_KEY) === "1";
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (savedManual && (saved === "THB" || saved === "USD" || saved === "both")) {
        setCurrencyState(saved);
        setManualOverride(true);
      } else {
        setCurrencyState(lang === "th" ? "THB" : "USD");
      }
    } catch {
      setCurrencyState(lang === "th" ? "THB" : "USD");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mounted && !manualOverride) {
      setCurrencyState(lang === "th" ? "THB" : "USD");
    }
  }, [lang, mounted, manualOverride]);

  const setCurrency = useCallback((next: CurrencyMode) => {
    setCurrencyState(next);
    setManualOverride(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.localStorage.setItem(MANUAL_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  const setMarketCurrency = useCallback(
    (next: MarketCurrency) => setCurrency(next),
    [setCurrency]
  );

  const marketCurrency: MarketCurrency =
    currency === "THB" ? "THB" : currency === "USD" ? "USD" : lang === "th" ? "THB" : "USD";

  const value = useMemo(
    () => ({ currency, marketCurrency, setCurrency, setMarketCurrency }),
    [currency, marketCurrency, setCurrency, setMarketCurrency]
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
