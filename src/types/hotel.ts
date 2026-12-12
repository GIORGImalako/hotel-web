export type AmenityId = 'infinity-pool' | 'hot-springs' | 'fitness-sanctuary';

export type CurrencyCode = 'USD' | 'EUR' | 'GEL';

export interface AmenityMetric {
  readonly label: string;
  readonly value: string;
}

export interface Amenity {
  readonly id: AmenityId;
  readonly tabLabel: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly temperatureOrStat: string;
  readonly hours: string;
  readonly shortDescription: string;
  readonly fullDescription: string;
  readonly highlights: readonly string[];
  readonly metrics: readonly AmenityMetric[];
  readonly ritualNote: string;
  readonly recommendedAddonId: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly fallbackGradient: string;
}

export type SuiteCategory = 'all' | 'skyline' | 'thermal' | 'penthouse';

export interface Suite {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly category: Exclude<SuiteCategory, 'all'>;
  readonly sizeSqm: number;
  readonly sizeSqft: number;
  readonly maxGuests: number;
  readonly ceilingHeightMeters: number;
  readonly floorPlanDimensions: string;
  readonly hasPrivateTerrace: boolean;
  readonly hasHotSpringAccess: boolean;
  readonly bedType: string;
  readonly view: string;
  readonly floor: string;
  readonly pricePerNight: number;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly fallbackGradient: string;
  readonly highlights: readonly string[];
  readonly amenities: readonly string[];
}

export interface FloorPlanRoom {
  readonly id: string;
  readonly label: string;
  readonly dimensions: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export type AddonPricingUnit = 'per-stay' | 'per-night' | 'per-guest';

export interface Addon {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly price: number;
  readonly pricingUnit: AddonPricingUnit;
  readonly detail: string;
}

export interface HeroAvailabilityState {
  readonly checkIn: string;
  readonly checkOut: string;
  readonly guests: number;
}

export interface BookingInitialState {
  readonly checkIn: string;
  readonly checkOut: string;
  readonly guests: number;
  readonly suiteId: string;
  readonly preselectedAddonIds?: readonly string[];
}

export interface BookingFormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  suiteId: string;
  selectedAddonIds: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  arrivalTime: string;
  specialRequests: string;
}

export type BookingValidationErrors = Partial<
  Record<'checkIn' | 'checkOut' | 'guests' | 'suiteId' | 'guestName' | 'guestEmail' | 'guestPhone', string>
>;

export interface BookingConfirmation {
  readonly referenceCode: string;
  readonly suiteId: string;
  readonly suiteName: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly nights: number;
  readonly guests: number;
  readonly suiteSubtotal: number;
  readonly addonsSubtotal: number;
  readonly serviceAndTax: number;
  readonly totalAmount: number;
  readonly selectedAddons: readonly Addon[];
  readonly guestName: string;
  readonly guestEmail: string;
}

export interface SavedReservation {
  readonly referenceCode: string;
  readonly guestName: string;
  readonly guestEmail: string;
  readonly guestPhone: string;
  readonly arrivalTime: string;
  readonly specialRequests: string;
  readonly suiteId: string;
  readonly suiteName: string;
  readonly checkIn: string;
  readonly checkOut: string;
  readonly nights: number;
  readonly guests: number;
  readonly selectedAddonIds: readonly string[];
  readonly selectedAddonNames: readonly string[];
  readonly suiteSubtotalUsd: number;
  readonly addonsSubtotalUsd: number;
  readonly serviceAndTaxUsd: number;
  readonly totalAmountUsd: number;
  readonly totalAmountInBookedCurrency: number;
  readonly bookedCurrency: CurrencyCode;
  readonly createdAt: string;
}

export type ToastType = 'success' | 'info' | 'warning';

export interface ToastItem {
  readonly id: string;
  readonly title?: string;
  readonly message: string;
  readonly type: ToastType;
}

export interface PhilosophyMetric {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly metric: string;
  readonly description: string;
}

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}
