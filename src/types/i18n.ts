import type { AmenityId, AmenityMetric, SuiteCategory } from './hotel';

export type SupportedLocale = 'en' | 'ka' | 'ru';

export type ThemeMode = 'dark' | 'light';

export interface LocalizedPhilosophyCopy {
  readonly eyebrow: string;
  readonly title: string;
  readonly metric: string;
  readonly description: string;
}

export interface LocalizedAmenityCopy {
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
  readonly imageAlt: string;
}

export interface LocalizedSuiteCopy {
  readonly name: string;
  readonly tagline: string;
  readonly bedType: string;
  readonly view: string;
  readonly floor: string;
  readonly imageAlt: string;
  readonly highlights: readonly string[];
  readonly amenities: readonly string[];
}

export interface LocalizedAddonCopy {
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly detail: string;
}

export interface TranslationDictionary {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly nav: {
    readonly sanctuaryTag: string;
    readonly about: string;
    readonly amenities: string;
    readonly suites: string;
    readonly contact: string;
    readonly myBooking: string;
    readonly bookNow: string;
    readonly bookYourSanctuary: string;
    readonly primaryNavAria: string;
    readonly mobileNavAria: string;
    readonly openMenuAria: string;
    readonly closeMenuAria: string;
    readonly languageSwitcherAria: string;
    readonly currencySwitcherAria: string;
    readonly switchToLightAria: string;
    readonly switchToDarkAria: string;
  };
  readonly hero: {
    readonly badge: string;
    readonly headlinePrimary: string;
    readonly headlineAccent: string;
    readonly subtitle: string;
    readonly discoverPhilosophy: string;
    readonly exploreSuites: string;
    readonly quickCheckAria: string;
    readonly checkIn: string;
    readonly checkOut: string;
    readonly guests: string;
    readonly checkInAria: string;
    readonly checkOutAria: string;
    readonly guestsAria: string;
    readonly checkAvailability: string;
    readonly imageAlt: string;
  };
  readonly philosophy: {
    readonly eyebrow: string;
    readonly titlePrimary: string;
    readonly titleAccent: string;
    readonly description: string;
    readonly items: Readonly<Record<'butler' | 'dining' | 'thermal', LocalizedPhilosophyCopy>>;
  };
  readonly wellness: {
    readonly eyebrow: string;
    readonly titlePrimary: string;
    readonly titleAccent: string;
    readonly subtitle: string;
    readonly tablistAria: string;
    readonly residentPrivilege: string;
    readonly expandDetails: string;
    readonly reserveWithStay: string;
    readonly closeDetailsAria: string;
    readonly curatorRitualNote: string;
    readonly hoursPrefix: string;
    readonly addToStay: string;
    readonly items: Readonly<Record<AmenityId, LocalizedAmenityCopy>>;
  };
  readonly suites: {
    readonly eyebrow: string;
    readonly titlePrimary: string;
    readonly titleAccent: string;
    readonly filterGroupAria: string;
    readonly filters: Readonly<Record<SuiteCategory, string>>;
    readonly compareSuitesButton: string;
    readonly floorPlanButton: string;
    readonly capacityWarningBadge: string;
    readonly eligibleForGuestsBadge: string;
    readonly perNight: string;
    readonly sqmUnit: string;
    readonly sqftUnit: string;
    readonly upToGuestsPrefix: string;
    readonly complimentaryNote: string;
    readonly reserveSuite: string;
    readonly items: Readonly<Record<string, LocalizedSuiteCopy>>;
  };
  readonly compareModal: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly closeAria: string;
    readonly featureColumn: string;
    readonly nightlyRate: string;
    readonly area: string;
    readonly bedConfig: string;
    readonly view: string;
    readonly terraceAndThermal: string;
    readonly maxGuests: string;
    readonly selectSuite: string;
    readonly included: string;
    readonly hotSpringSuiteAccess: string;
    readonly privateBalcony: string;
    readonly privateTerrace: string;
    readonly suitableForSearch: string;
    readonly exceedsSearch: string;
  };
  readonly floorPlanModal: {
    readonly eyebrow: string;
    readonly closeAria: string;
    readonly dimensionsTitle: string;
    readonly ceilingLabel: string;
    readonly amenitiesTitle: string;
    readonly reserveButton: string;
    readonly architecturalScaleNote: string;
    readonly rooms: {
      readonly masterBedroom: string;
      readonly privateSalon: string;
      readonly spaBath: string;
      readonly thermalLoggia: string;
      readonly balconyTerrace: string;
      readonly foyerGallery: string;
      readonly diningSalon: string;
      readonly privateSauna: string;
      readonly rooftopDeck: string;
    };
  };
  readonly booking: {
    readonly conciergeEyebrow: string;
    readonly modalTitle: string;
    readonly confirmedTitle: string;
    readonly closeAria: string;
    readonly step1: string;
    readonly step2: string;
    readonly step3: string;
    readonly checkIn: string;
    readonly checkOut: string;
    readonly selectedSuite: string;
    readonly selectSuiteAria: string;
    readonly guestsLabelPrefix: string;
    readonly maxShort: string;
    readonly guestsAria: string;
    readonly fullNameLabel: string;
    readonly fullNamePlaceholder: string;
    readonly emailLabel: string;
    readonly emailPlaceholder: string;
    readonly phoneLabel: string;
    readonly phonePlaceholder: string;
    readonly arrivalLabel: string;
    readonly arrivalAria: string;
    readonly specialRequestsLabel: string;
    readonly specialRequestsPlaceholder: string;
    readonly arrivalOptions: readonly string[];
    readonly pricingUnits: {
      readonly perStay: string;
      readonly perNight: string;
      readonly perGuest: string;
    };
    readonly summaryNightRateSeparator: string;
    readonly conciergeTaxLabel: string;
    readonly estimatedTotalLabel: string;
    readonly confirmReservation: string;
    readonly confirmingAvailability: string;
    readonly guaranteeNote: string;
    readonly errors: {
      readonly checkIn: string;
      readonly checkOut: string;
      readonly maxGuests: string;
      readonly guestName: string;
      readonly guestEmail: string;
      readonly guestPhone: string;
    };
    readonly confirmation: {
      readonly referencePrefix: string;
      readonly copyReferenceCode: string;
      readonly copiedReferenceCode: string;
      readonly awaitArrivalPrefix: string;
      readonly dispatchedPrefix: string;
      readonly dispatchedSuffix: string;
      readonly residenceLabel: string;
      readonly occupancyLabel: string;
      readonly checkInLabel: string;
      readonly checkOutLabel: string;
      readonly includedEnhancements: string;
      readonly guaranteedTotal: string;
      readonly modifyPreferences: string;
      readonly returnToHotel: string;
    };
    readonly addons: Readonly<Record<string, LocalizedAddonCopy>>;
  };
  readonly myBooking: {
    readonly eyebrow: string;
    readonly title: string;
    readonly closeAria: string;
    readonly searchPlaceholder: string;
    readonly searchButton: string;
    readonly activeBookingBadge: string;
    readonly bookedOnLabel: string;
    readonly guestLabel: string;
    readonly emptyTitle: string;
    readonly emptyDescription: string;
    readonly notFoundMessage: string;
    readonly cancelReservation: string;
    readonly confirmCancelPrompt: string;
    readonly confirmCancelButton: string;
    readonly keepReservationButton: string;
    readonly exploreSuitesButton: string;
  };
  readonly toasts: {
    readonly dismissAria: string;
    readonly availabilityFilteredTitle: string;
    readonly availabilityFilteredBody: string;
    readonly reservationConfirmedTitle: string;
    readonly reservationConfirmedBody: string;
    readonly referenceCopiedTitle: string;
    readonly referenceCopiedBody: string;
    readonly reservationCancelledTitle: string;
    readonly reservationCancelledBody: string;
    readonly dispatchSubscribedTitle: string;
    readonly dispatchSubscribedBody: string;
  };
  readonly footer: {
    readonly brandDescription: string;
    readonly requestPrivateResidence: string;
    readonly conciergeHeading: string;
    readonly sanctuaryHeading: string;
    readonly dispatchHeading: string;
    readonly dispatchDescription: string;
    readonly dispatchPlaceholder: string;
    readonly dispatchInputAria: string;
    readonly dispatchSubmitAria: string;
    readonly joinButton: string;
    readonly dispatchSuccess: string;
    readonly dispatchError: string;
    readonly addressLine1: string;
    readonly addressLine2: string;
    readonly checkInTime: string;
    readonly copyrightSuffix: string;
  };
  readonly grammar: {
    readonly formatGuests: (count: number) => string;
    readonly formatNights: (count: number) => string;
  };
}
