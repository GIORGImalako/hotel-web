import { createContext } from 'react';
import type {
  Addon,
  Amenity,
  NavLinkItem,
  PhilosophyMetric,
  Suite,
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

export const LanguageContext = createContext<LanguageContextValue | null>(null);
export const ThemeContext = createContext<ThemeContextValue | null>(null);
