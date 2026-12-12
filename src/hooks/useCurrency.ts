import { useContext } from 'react';
import { CurrencyContext } from '../context/hotelContexts';
import type { CurrencyContextValue } from '../context/hotelContexts';

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider.');
  }
  return ctx;
}
