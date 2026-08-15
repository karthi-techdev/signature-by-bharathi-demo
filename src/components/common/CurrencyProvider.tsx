"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CurrencyCode, CurrencyRate } from "@/types";
import { CURRENCY_RATES } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

interface CurrencyContextType {
  currentCurrency: CurrencyCode;
  currencyInfo: CurrencyRate;
  setCurrency: (code: CurrencyCode) => void;
  format: (priceINR: number) => string;
  allCurrencies: CurrencyRate[];
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyCode>("INR");

  useEffect(() => {
    const saved = localStorage.getItem("sbb_currency") as CurrencyCode;
    if (saved && CURRENCY_RATES[saved]) {
      setCurrentCurrency(saved);
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    if (CURRENCY_RATES[code]) {
      setCurrentCurrency(code);
      localStorage.setItem("sbb_currency", code);
    }
  };

  const currencyInfo = CURRENCY_RATES[currentCurrency] || CURRENCY_RATES.INR;

  const format = (priceINR: number) => formatPrice(priceINR, currentCurrency);

  const allCurrencies = Object.values(CURRENCY_RATES);

  return (
    <CurrencyContext.Provider
      value={{
        currentCurrency,
        currencyInfo,
        setCurrency,
        format,
        allCurrencies,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
