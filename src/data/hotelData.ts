import type {
  AddonPricingUnit,
  AmenityId,
  SuiteCategory,
} from '../types/hotel';

export interface NavRouteSpec {
  readonly key: 'about' | 'amenities' | 'suites' | 'contact';
  readonly href: string;
}

export const NAV_ROUTE_SPECS: readonly NavRouteSpec[] = [
  { key: 'about', href: '#about' },
  { key: 'amenities', href: '#amenities' },
  { key: 'suites', href: '#suites' },
  { key: 'contact', href: '#contact' },
];

export const PHILOSOPHY_ORDER: readonly ('butler' | 'dining' | 'thermal')[] = [
  'butler',
  'dining',
  'thermal',
];

export const HERO_MEDIA_BASE = {
  imageUrl:
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80',
  fallbackGradient:
    'radial-gradient(circle at 72% 28%, rgba(212, 175, 55, 0.22), transparent 48%), linear-gradient(135deg, #17171d 0%, #0a0a0c 60%, #14120c 100%)',
} as const;

export interface AmenitySpec {
  readonly id: AmenityId;
  readonly recommendedAddonId: string;
  readonly imageUrl: string;
  readonly fallbackGradient: string;
}

export const AMENITY_SPECS: readonly AmenitySpec[] = [
  {
    id: 'infinity-pool',
    recommendedAddonId: 'champagne-tasting',
    imageUrl:
      'https://images.unsplash.com/photo-1776363497229-616cc7a541fe?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.2), transparent 55%), linear-gradient(160deg, #161820 0%, #0a0a0c 100%)',
  },
  {
    id: 'hot-springs',
    recommendedAddonId: 'geothermal-session',
    imageUrl:
      'https://images.unsplash.com/photo-1644413638617-02369c89c156?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'radial-gradient(circle at 65% 40%, rgba(212, 175, 55, 0.18), transparent 52%), linear-gradient(150deg, #1b1713 0%, #0a0a0c 100%)',
  },
  {
    id: 'fitness-sanctuary',
    recommendedAddonId: 'personal-trainer',
    imageUrl:
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'radial-gradient(circle at 50% 25%, rgba(229, 193, 88, 0.16), transparent 55%), linear-gradient(160deg, #15151a 0%, #0a0a0c 100%)',
  },
];

export interface SuiteSpec {
  readonly id: string;
  readonly category: Exclude<SuiteCategory, 'all'>;
  readonly sizeSqm: number;
  readonly sizeSqft: number;
  readonly maxGuests: number;
  readonly ceilingHeightMeters: number;
  readonly floorPlanDimensions: string;
  readonly hasPrivateTerrace: boolean;
  readonly hasHotSpringAccess: boolean;
  readonly pricePerNight: number;
  readonly imageUrl: string;
  readonly fallbackGradient: string;
}

export const SUITE_SPECS: readonly SuiteSpec[] = [
  {
    id: 'nocturne-courtyard',
    category: 'thermal',
    sizeSqm: 78,
    sizeSqft: 840,
    maxGuests: 2,
    ceilingHeightMeters: 3.4,
    floorPlanDimensions: '14.2 m x 5.5 m',
    hasPrivateTerrace: false,
    hasHotSpringAccess: true,
    pricePerNight: 980,
    imageUrl:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient:
      'radial-gradient(circle at 70% 30%, rgba(212, 175, 55, 0.18), transparent 50%), linear-gradient(145deg, #1a1816 0%, #0a0a0c 100%)',
  },
  {
    id: 'sovereign-skyline',
    category: 'skyline',
    sizeSqm: 118,
    sizeSqft: 1270,
    maxGuests: 3,
    ceilingHeightMeters: 3.8,
    floorPlanDimensions: '16.8 m x 7.0 m',
    hasPrivateTerrace: true,
    hasHotSpringAccess: true,
    pricePerNight: 1650,
    imageUrl:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient:
      'radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.2), transparent 50%), linear-gradient(145deg, #16181f 0%, #0a0a0c 100%)',
  },
  {
    id: 'imperial-thermal',
    category: 'thermal',
    sizeSqm: 165,
    sizeSqft: 1775,
    maxGuests: 4,
    ceilingHeightMeters: 4.0,
    floorPlanDimensions: '19.4 m x 8.5 m',
    hasPrivateTerrace: true,
    hasHotSpringAccess: true,
    pricePerNight: 2450,
    imageUrl:
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient:
      'radial-gradient(circle at 60% 25%, rgba(229, 193, 88, 0.2), transparent 52%), linear-gradient(145deg, #1b1712 0%, #0a0a0c 100%)',
  },
  {
    id: 'obsidian-penthouse',
    category: 'penthouse',
    sizeSqm: 310,
    sizeSqft: 3340,
    maxGuests: 6,
    ceilingHeightMeters: 4.6,
    floorPlanDimensions: '24.8 m x 12.5 m',
    hasPrivateTerrace: true,
    hasHotSpringAccess: true,
    pricePerNight: 4800,
    imageUrl:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80',
    fallbackGradient:
      'radial-gradient(circle at 50% 20%, rgba(212, 175, 55, 0.28), transparent 52%), linear-gradient(155deg, #19181d 0%, #0a0a0c 100%)',
  },
];

export interface AddonSpec {
  readonly id: string;
  readonly price: number;
  readonly pricingUnit: AddonPricingUnit;
}

export const ADDON_SPECS: readonly AddonSpec[] = [
  { id: 'geothermal-session', price: 120, pricingUnit: 'per-stay' },
  { id: 'airport-transfer', price: 85, pricingUnit: 'per-stay' },
  { id: 'champagne-tasting', price: 150, pricingUnit: 'per-stay' },
  { id: 'personal-trainer', price: 90, pricingUnit: 'per-stay' },
];

export const HOTEL_CONTACT_BASE = {
  brandName: 'HOTEL +',
  phone: '+41 44 580 90 00',
  email: 'concierge@hotelplus.luxury',
} as const;
