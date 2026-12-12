import { createContext } from 'react';
import type {
  Addon,
  Amenity,
  CurrencyCode,
  NavLinkItem,
  PhilosophyMetric,
  Suite,
  ToastItem,
  ToastType,
} from '../types/hotel';
import type {
  SupportedLocale,
  ThemeMode,
  TranslationDictionary,
} from '../types/i18n';

export interface LanguageContextValue {
  readonly locale: SupportedLocale;
  readonly setLocale: (next: SupportedLocale) => void;
  readonly dictionary: TranslationDictionary;
  readonly navLinks: readonly NavLinkItem[];
  readonly philosophyMetrics: readonly PhilosophyMetric[];
  readonly amenities: readonly Amenity[];
  readonly suites: readonly Suite[];
  readonly addons: readonly Addon[];
  readonly heroImageUrl: string;
  readonly heroFallbackGradient: string;
  readonly contactPhone: string;
  readonly contactEmail: string;
}

export interface ThemeContextValue {
  readonly theme: ThemeMode;
  readonly setTheme: (next: ThemeMode) => void;
  readonly toggleTheme: () => void;
}

export interface CurrencyContextValue {
  readonly currency: CurrencyCode;
  readonly symbol: string;
  readonly setCurrency: (next: CurrencyCode) => void;
  readonly convertFromUsd: (amountUsd: number) => number;
  readonly formatPrice: (amountUsd: number) => string;
  readonly formatBookedAmount: (amount: number, code: CurrencyCode) => string;
}

export interface ToastContextValue {
  readonly toasts: readonly ToastItem[];
  readonly showToast: (options: {
    readonly title?: string;
    readonly message: string;
    readonly type?: ToastType;
  }) => void;
  readonly dismissToast: (id: string) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
export const ThemeContext = createContext<ThemeContextValue | null>(null);
export const CurrencyContext = createContext<CurrencyContextValue | null>(null);
export const ToastContext = createContext<ToastContextValue | null>(null);
