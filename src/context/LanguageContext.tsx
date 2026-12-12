import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
  ADDON_SPECS,
  AMENITY_SPECS,
  HERO_MEDIA_BASE,
  HOTEL_CONTACT_BASE,
  NAV_ROUTE_SPECS,
  PHILOSOPHY_ORDER,
  SUITE_SPECS,
} from '../data/hotelData';
import { TRANSLATIONS } from '../i18n/translations';
import type {
  Addon,
  Amenity,
  NavLinkItem,
  PhilosophyMetric,
  Suite,
} from '../types/hotel';
import type { SupportedLocale } from '../types/i18n';
import { LanguageContext } from './hotelContexts';
import type { LanguageContextValue } from './hotelContexts';

const STORAGE_LANG_KEY = 'hotel-plus-lang';

function isSupportedLocale(value: string | null): value is SupportedLocale {
  return value === 'en' || value === 'ka' || value === 'ru';
}

function getInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (isSupportedLocale(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'en';
}

export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(getInitialLocale);

  const setLocale = useCallback((nextLocale: SupportedLocale): void => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, nextLocale);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const dictionary = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
    document.title = dictionary.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dictionary.meta.description);
    }
  }, [locale, dictionary]);

  const value = useMemo<LanguageContextValue>(() => {
    const navLinks: readonly NavLinkItem[] = NAV_ROUTE_SPECS.map((route) => ({
      href: route.href,
      label: dictionary.nav[route.key],
    }));

    const philosophyMetrics: readonly PhilosophyMetric[] = PHILOSOPHY_ORDER.map(
      (id) => {
        const copy = dictionary.philosophy.items[id];
        return {
          id,
          eyebrow: copy.eyebrow,
          title: copy.title,
          metric: copy.metric,
          description: copy.description,
        };
      }
    );

    const amenities: readonly Amenity[] = AMENITY_SPECS.map((spec) => {
      const copy = dictionary.wellness.items[spec.id];
      return {
        id: spec.id,
        recommendedAddonId: spec.recommendedAddonId,
        imageUrl: spec.imageUrl,
        fallbackGradient: spec.fallbackGradient,
        ...copy,
      };
    });

    const suites: readonly Suite[] = SUITE_SPECS.map((spec) => {
      const copy = dictionary.suites.items[spec.id];
      return {
        id: spec.id,
        category: spec.category,
        sizeSqm: spec.sizeSqm,
        sizeSqft: spec.sizeSqft,
        maxGuests: spec.maxGuests,
        ceilingHeightMeters: spec.ceilingHeightMeters,
        floorPlanDimensions: spec.floorPlanDimensions,
        hasPrivateTerrace: spec.hasPrivateTerrace,
        hasHotSpringAccess: spec.hasHotSpringAccess,
        pricePerNight: spec.pricePerNight,
        imageUrl: spec.imageUrl,
        fallbackGradient: spec.fallbackGradient,
        name: copy.name,
        tagline: copy.tagline,
        bedType: copy.bedType,
        view: copy.view,
        floor: copy.floor,
        imageAlt: copy.imageAlt,
        highlights: copy.highlights,
        amenities: copy.amenities,
      };
    });

    const addons: readonly Addon[] = ADDON_SPECS.map((spec) => {
      const copy = dictionary.booking.addons[spec.id];
      return {
        id: spec.id,
        price: spec.price,
        pricingUnit: spec.pricingUnit,
        ...copy,
      };
    });

    return {
      locale,
      setLocale,
      dictionary,
      navLinks,
      philosophyMetrics,
      amenities,
      suites,
      addons,
      heroImageUrl: HERO_MEDIA_BASE.imageUrl,
      heroFallbackGradient: HERO_MEDIA_BASE.fallbackGradient,
      contactPhone: HOTEL_CONTACT_BASE.phone,
      contactEmail: HOTEL_CONTACT_BASE.email,
    };
  }, [locale, setLocale, dictionary]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
