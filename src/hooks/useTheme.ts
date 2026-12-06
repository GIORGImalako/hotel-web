import { useContext } from 'react';
import { ThemeContext } from '../context/hotelContexts';
import type { ThemeContextValue } from '../context/hotelContexts';

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return ctx;
}
