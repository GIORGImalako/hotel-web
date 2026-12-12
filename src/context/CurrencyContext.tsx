import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CurrencyCode } from '../types/hotel';
import { CurrencyContext } from './hotelContexts';
import type { CurrencyContextValue } from './hotelContexts';

const STORAGE_CURRENCY_KEY = 'hotel-plus-currency';

const CURRENCY_RATES: Readonly<Record<CurrencyCode, number>> = {
  USD: 1,
  EUR: 0.92,
  GEL: 2.75,
};

const CURRENCY_SYMBOLS: Readonly<Record<CurrencyCode, string>> = {
  USD: '$',
  EUR: '€',
  GEL: '₾',
};

function isCurrencyCode(value: string | null): value is CurrencyCode {
  return value === 'USD' || value === 'EUR' || value === 'GEL';
}

function getInitialCurrency(): CurrencyCode {
  if (typeof window === 'undefined') {
    return 'USD';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_CURRENCY_KEY);
    if (isCurrencyCode(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'USD';
}

function formatWithSymbol(amount: number, code: CurrencyCode): string {
  const formattedNumber = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${CURRENCY_SYMBOLS[code]}${formattedNumber}`;
}

export function CurrencyProvider({ children }: { readonly children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(getInitialCurrency);

  const setCurrency = useCallback((nextCurrency: CurrencyCode): void => {
    setCurrencyState(nextCurrency);
    try {
      window.localStorage.setItem(STORAGE_CURRENCY_KEY, nextCurrency);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const convertFromUsd = useCallback(
    (amountUsd: number): number => Math.round(amountUsd * CURRENCY_RATES[currency]),
    [currency]
  );

  const formatPrice = useCallback(
    (amountUsd: number): string =>
      formatWithSymbol(convertFromUsd(amountUsd), currency),
    [convertFromUsd, currency]
  );

  const formatBookedAmount = useCallback(
    (amount: number, code: CurrencyCode): string =>
      formatWithSymbol(amount, code),
    []
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      symbol: CURRENCY_SYMBOLS[currency],
      setCurrency,
      convertFromUsd,
      formatPrice,
      formatBookedAmount,
    }),
    [currency, setCurrency, convertFromUsd, formatPrice, formatBookedAmount]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}
