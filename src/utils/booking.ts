import type { Addon, Suite } from '../types/hotel';
import type { SupportedLocale, TranslationDictionary } from '../types/i18n';

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const TODAY_ISO: string = formatIsoDate(new Date());
export const CURRENT_YEAR: number = new Date().getFullYear();

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    const fallback = new Date();
    fallback.setDate(fallback.getDate() + days);
    return formatIsoDate(fallback);
  }
  parsed.setDate(parsed.getDate() + days);
  return formatIsoDate(parsed);
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

const INTL_LOCALES: Readonly<Record<SupportedLocale, string>> = {
  en: 'en-US',
  ka: 'ka-GE',
  ru: 'ru-RU',
};

const GEORGIAN_MONTHS_SHORT: readonly string[] = [
  'იან',
  'თებ',
  'მარ',
  'აპრ',
  'მაი',
  'ივნ',
  'ივლ',
  'აგვ',
  'სექ',
  'ოქტ',
  'ნოე',
  'დეკ',
];

export function formatReadableDate(
  isoDate: string,
  locale: SupportedLocale = 'en'
): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  if (locale === 'ka') {
    const monthName = GEORGIAN_MONTHS_SHORT[parsed.getMonth()] ?? '';
    return `${parsed.getDate()} ${monthName}, ${parsed.getFullYear()}`;
  }
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

export function computeAddonLineTotal(
  addon: Addon,
  nights: number,
  guests: number
): number {
  switch (addon.pricingUnit) {
    case 'per-night':
      return addon.price * Math.max(nights, 1);
    case 'per-guest':
      return addon.price * Math.max(guests, 1);
    case 'per-stay':
      return addon.price;
  }
}

export interface BookingTotals {
  readonly nights: number;
  readonly suiteSubtotal: number;
  readonly addonsSubtotal: number;
  readonly serviceAndTax: number;
  readonly totalAmount: number;
}

export function calculateBookingTotals(
  suite: Suite | undefined,
  nights: number,
  guests: number,
  selectedAddons: readonly Addon[]
): BookingTotals {
  const safeNights = Math.max(nights, 1);
  const suiteSubtotal = suite ? suite.pricePerNight * safeNights : 0;
  const addonsSubtotal = selectedAddons.reduce(
    (sum, addon) => sum + computeAddonLineTotal(addon, safeNights, guests),
    0
  );
  const serviceAndTax = Math.round((suiteSubtotal + addonsSubtotal) * 0.12);
  const totalAmount = suiteSubtotal + addonsSubtotal + serviceAndTax;

  return {
    nights: safeNights,
    suiteSubtotal,
    addonsSubtotal,
    serviceAndTax,
    totalAmount,
  };
}

export function formatPricingUnit(
  unit: Addon['pricingUnit'],
  labels?: TranslationDictionary['booking']['pricingUnits']
): string {
  switch (unit) {
    case 'per-stay':
      return labels?.perStay ?? 'per stay';
    case 'per-night':
      return labels?.perNight ?? 'per night';
    case 'per-guest':
      return labels?.perGuest ?? 'per guest';
  }
}
