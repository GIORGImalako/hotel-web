import type {
  Addon,
  Amenity,
  NavLinkItem,
  PhilosophyMetric,
  Suite,
} from '../types/hotel';

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Suites', href: '#suites' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_MEDIA = {
  imageUrl:
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80',
  imageAlt: 'HOTEL + illuminated dark limestone architectural facade at dusk',
  fallbackGradient:
    'radial-gradient(circle at 72% 28%, rgba(212, 175, 55, 0.22), transparent 48%), linear-gradient(135deg, #17171d 0%, #0a0a0c 60%, #14120c 100%)',
} as const;

export const PHILOSOPHY_METRICS: readonly PhilosophyMetric[] = [
  {
    id: 'butler',
    eyebrow: '01 · Discreet Mastery',
    title: '24/7 Butler Service',
    metric: '1 : 1 Ratio',
    description:
      'Every residence is paired with a dedicated residential butler trained in anticipatory, unscripted hospitality — from private garment pressing to twilight terrace staging.',
  },
  {
    id: 'dining',
    eyebrow: '02 · Culinary Craft',
    title: 'Michelin-Star Dining',
    metric: 'Two Stars',
    description:
      'Savor charcoal-kissed seasonal tasting menus at Atelier Aurelia, accompanied by rare cellar allocations curated by our Master Sommelier.',
  },
  {
    id: 'thermal',
    eyebrow: '03 · Restorative Waters',
    title: 'Private Thermal Sanctuary',
    metric: '1,800 m²',
    description:
      'Carved from black basalt beneath the tower, our mineral-rich geothermal springs and skyline hydro-pools restore circadian balance in whisper-quiet privacy.',
  },
];

export const AMENITIES: readonly Amenity[] = [
  {
    id: 'infinity-pool',
    tabLabel: 'Skyline Infinity Pool',
    badge: '42nd Floor · Heated Year-Round',
    title: 'Skyline Infinity Pool',
    subtitle: 'Cantilevered midnight waters suspended above the glittering horizon.',
    temperatureOrStat: '30°C / 86°F',
    hours: '06:00 – 23:30 Daily',
    shortDescription:
      'Heated year-round to a silk-warm 30°C (86°F), our 28-meter obsidian-tiled infinity pool dissolves seamlessly into the night skyline, framed by veiled private cabanas and bespoke poolside champagne service.',
    fullDescription:
      'Positioned on our 42nd-floor architectural cantilever, the Skyline Infinity Pool pairs acoustic stillness with panoramic city vistas. Guests may reserve heated stone-lined cabanas equipped with sunken fire bowls, chilled towel misting, and direct call buttons for Dom Pérignon pours and raw-bar coastal plates.',
    highlights: [
      'Heated year-round to 30°C / 86°F with zero-chlorine UV-mineral filtration',
      'Eight draped private cabanas with heated basalt loungers & acoustic privacy',
      'Dedicated poolside sommelier, vintage champagne & all-day dining service',
      'Adults-only twilight swim hours from 20:00 with ambient underwater lighting',
    ],
    metrics: [
      { label: 'Water Temp', value: '30°C / 86°F' },
      { label: 'Span', value: '28 Meters' },
      { label: 'Elevation', value: 'Level 42' },
      { label: 'Cabanas', value: '8 Private' },
    ],
    ritualNote:
      'Complimentary chilled eucalyptus towels, mineral sunscreen, and twilight herbal infusions are refreshed hourly by our pool attendants.',
    recommendedAddonId: 'private-cabana',
    imageUrl:
      'https://images.unsplash.com/photo-1776363497229-616cc7a541fe?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Rooftop skyline infinity pool illuminated at dusk overlooking the city',
    fallbackGradient:
      'radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.2), transparent 55%), linear-gradient(160deg, #161820 0%, #0a0a0c 100%)',
  },
  {
    id: 'hot-springs',
    tabLabel: 'Geothermal Hot Springs',
    badge: 'Subterranean Vault · Mineral Thermal',
    title: 'Geothermal Hot Springs',
    subtitle: 'Natural mineral-rich thermal baths sculpted in dark volcanic basalt.',
    temperatureOrStat: '40°C / 104°F',
    hours: '07:00 – 23:00 Daily',
    shortDescription:
      'Drawn from deep-earth mineral aquifers and maintained at 40°C (104°F), our subterranean thermal baths offer magnesium-rich soaking pools, cedar hydrotherapy suites, and candlelit silence.',
    fullDescription:
      'Inspired by ancient Japanese onsen rituals and European kurhaus architecture, the Geothermal Hot Springs occupy two serene sub-levels beneath HOTEL +. Guests move rhythmically between the 40°C primary mineral bath, 11°C glacial plunge, cedar steam pavilion, and private hinoki soaking rooms.',
    highlights: [
      'Natural mineral-rich geothermal waters maintained at 40°C / 104°F',
      'Private candlelit basalt & hinoki wood soaking alcoves for couples',
      'Contrast hydrotherapy circuit with 11°C cold plunge & mist rain shower',
      'Silent-sanctuary acoustic policy with warm yuzu & roasted barley tea bar',
    ],
    metrics: [
      { label: 'Thermal Temp', value: '40°C / 104°F' },
      { label: 'Cold Plunge', value: '11°C / 52°F' },
      { label: 'Minerals', value: 'Mg · Si · Ca' },
      { label: 'Private Suites', value: '6 Hinoki' },
    ],
    ritualNote:
      'We recommend a 15-minute thermal immersion followed by a 90-second glacial plunge and 10 minutes on heated obsidian daybeds.',
    recommendedAddonId: 'obsidian-ritual',
    imageUrl:
      'https://images.unsplash.com/photo-1644413638617-02369c89c156?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Atmospheric dark stone geothermal hot spring thermal bath with rising mist',
    fallbackGradient:
      'radial-gradient(circle at 65% 40%, rgba(212, 175, 55, 0.18), transparent 52%), linear-gradient(150deg, #1b1713 0%, #0a0a0c 100%)',
  },
  {
    id: 'fitness-sanctuary',
    tabLabel: 'Apex Performance Studio',
    badge: 'Level 05 · 24/7 Private Access',
    title: 'Apex Performance Studio',
    subtitle: 'Bespoke biometric conditioning, black-brass strength floor & cryo-recovery.',
    temperatureOrStat: '24/7 Keycard',
    hours: 'Open 24 Hours',
    shortDescription:
      'Outfitted in custom matte-black and brushed-gold Technogym Artis apparatus, our private gym combines metabolic diagnostics, Olympic strength bays, and infrared recovery lounges.',
    fullDescription:
      'Designed for discerning travelers who never compromise their training cadence, the Apex Performance Studio limits floor capacity to maintain calm focus. Complimentary bespoke activewear laundry, electrolyte apothecary elixirs, and private performance coaches are available around the clock.',
    highlights: [
      'Matte-obsidian Technogym Artis cardio & custom brass-plated free weights',
      'Dedicated Pilates Reformer loft & sunrise panoramic yoga pavilion',
      'Cryotherapy chamber, compression recovery boots & infrared stretching bay',
      'On-demand master trainers, physiotherapists & tailored post-session shakes',
    ],
    metrics: [
      { label: 'Access', value: '24 / 7' },
      { label: 'Floor Area', value: '640 m²' },
      { label: 'Apparatus', value: 'Technogym Artis' },
      { label: 'Recovery', value: 'Cryo & IR' },
    ],
    ritualNote:
      'Leave your athletic wear in your suite dressing room — our valet returns freshly laundered garments within three hours.',
    recommendedAddonId: 'private-cabana',
    imageUrl:
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Moody luxury private gym studio with architectural lighting and training equipment',
    fallbackGradient:
      'radial-gradient(circle at 50% 25%, rgba(229, 193, 88, 0.16), transparent 55%), linear-gradient(160deg, #15151a 0%, #0a0a0c 100%)',
  },
];

export const SUITES: readonly Suite[] = [
  {
    id: 'nocturne-courtyard',
    name: 'Nocturne Courtyard Suite',
    tagline: 'Hushed smoked-oak sanctuary overlooking the candlelit bamboo atrium.',
    category: 'thermal',
    sizeSqm: 78,
    sizeSqft: 840,
    maxGuests: 2,
    bedType: 'Emperor King',
    view: 'Zen Atrium & Reflection Pool',
    floor: 'Levels 08 – 14',
    pricePerNight: 980,
    imageUrl:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Nocturne Courtyard Suite featuring warm ambient lighting and custom upholstered king bed',
    fallbackGradient:
      'radial-gradient(circle at 70% 30%, rgba(212, 175, 55, 0.18), transparent 50%), linear-gradient(145deg, #1a1816 0%, #0a0a0c 100%)',
    highlights: [
      'Deep-soaking Nero Marquina marble tub',
      'Direct private elevator to Geothermal Springs',
      'Hand-tufted silk carpet & blackout drapery',
    ],
    amenities: [
      '24/7 Butler Service',
      'Complimentary Thermal Access',
      'Curated In-Suite Bar',
      'Dyson & Aesop Ritual Kit',
    ],
  },
  {
    id: 'sovereign-skyline',
    name: 'Sovereign Skyline Suite',
    tagline: 'Corner glass residence commanding 270-degree nocturnal skyline views.',
    category: 'skyline',
    sizeSqm: 118,
    sizeSqft: 1270,
    maxGuests: 3,
    bedType: 'Emperor King + Salon',
    view: '270° Panoramic Skyline',
    floor: 'Levels 26 – 35',
    pricePerNight: 1650,
    imageUrl:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Sovereign Skyline Suite with floor-to-ceiling windows and bespoke lounge seating',
    fallbackGradient:
      'radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.2), transparent 50%), linear-gradient(145deg, #16181f 0%, #0a0a0c 100%)',
    highlights: [
      'Separate entertaining salon & dining alcove',
      'Custom brass espresso & cocktail atelier',
      'Rainwater steam shower with skyline window',
    ],
    amenities: [
      '24/7 Butler Service',
      'Priority Pool Cabana',
      'Chauffeur Drop-Off',
      'Private Sommelier Pairing',
    ],
  },
  {
    id: 'imperial-thermal',
    name: 'Imperial Thermal Residence',
    tagline: 'Private in-suite mineral soaking terrace fed directly from our geothermal spring.',
    category: 'thermal',
    sizeSqm: 165,
    sizeSqft: 1775,
    maxGuests: 4,
    bedType: 'Two Emperor Kings',
    view: 'Private Terrace & City Lights',
    floor: 'Levels 18 – 24',
    pricePerNight: 2450,
    imageUrl:
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Imperial Thermal Residence bedroom suite with warm moody timber and silk accents',
    fallbackGradient:
      'radial-gradient(circle at 60% 25%, rgba(229, 193, 88, 0.2), transparent 52%), linear-gradient(145deg, #1b1712 0%, #0a0a0c 100%)',
    highlights: [
      'Heated 40°C mineral stone tub on private loggia',
      'Two marble-clad dressing galleries',
      'In-suite cedar dry sauna & aroma steam',
    ],
    amenities: [
      'Dedicated Butler Team',
      'Daily Breakfast in Residence',
      'Unlimited Thermal Sanctuary',
      'Garment Pressing Included',
    ],
  },
  {
    id: 'obsidian-penthouse',
    name: 'The Obsidian Penthouse',
    tagline: 'Crown-floor architectural masterpiece with private dining salon and infinity loggia.',
    category: 'penthouse',
    sizeSqm: 310,
    sizeSqft: 3340,
    maxGuests: 6,
    bedType: 'Three Master Suites',
    view: '360° Crown Horizon',
    floor: 'Level 44 (Private Key)',
    pricePerNight: 4800,
    imageUrl:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'The Obsidian Penthouse master lounge with dark designer upholstery and warm gold accents',
    fallbackGradient:
      'radial-gradient(circle at 50% 20%, rgba(212, 175, 55, 0.28), transparent 52%), linear-gradient(155deg, #19181d 0%, #0a0a0c 100%)',
    highlights: [
      'Private keycard elevator foyer & baby grand piano',
      'Eight-seat dining salon serviced by Atelier Aurelia',
      'Private rooftop fire lounge & telescope deck',
    ],
    amenities: [
      'Round-Trip Maybach Transfer',
      'Private Chef Dinner Included',
      'Personal Security Escort',
      'Dedicated 24/7 Head Butler',
    ],
  },
];

export const ADDONS: readonly Addon[] = [
  {
    id: 'private-cabana',
    name: 'Skyline Infinity Private Cabana',
    category: 'Poolside Privilege',
    description:
      'Full-day reservation of a heated draped cabana overlooking the city with chilled Dom Pérignon Vintage.',
    price: 380,
    pricingUnit: 'per-stay',
    detail: 'Includes 1 bottle Vintage Champagne & artisanal fruit platter',
  },
  {
    id: 'obsidian-ritual',
    name: '90-Min Obsidian Thermal Ritual',
    category: 'Thermal Spa',
    description:
      'Private basalt hot-stone massage paired with exclusive after-hours access to a hinoki soaking alcove.',
    price: 290,
    pricingUnit: 'per-guest',
    detail: '90 minutes · Private thermal suite included',
  },
  {
    id: 'michelin-tasting',
    name: "Atelier Aurelia Chef's Tasting",
    category: 'Michelin Gastronomy',
    description:
      'Nine-course nocturnal tasting menu at our two-Michelin-starred dining room with reserve wine pairing.',
    price: 340,
    pricingUnit: 'per-guest',
    detail: 'Guaranteed prime salon seating at 20:00',
  },
  {
    id: 'maybach-transfer',
    name: 'Chauffeur Maybach S-Class Transfer',
    category: 'Private Arrival',
    description:
      'Tarmac or terminal meet-and-greet with chilled espresso, scented towels, and express in-suite check-in.',
    price: 240,
    pricingUnit: 'per-stay',
    detail: 'Round-trip private airport or helipad transfer',
  },
];

export const HOTEL_CONTACT = {
  brandName: 'HOTEL +',
  tagline: 'Architectural Stillness. Sovereign Hospitality.',
  addressLine1: '108 Obsidian Promenade',
  addressLine2: '8001 Zurich · Financial & Lakefront District',
  phone: '+41 44 580 90 00',
  email: 'concierge@hotelplus.luxury',
  checkInTime: '15:00 Check-in · 12:00 Late Departure',
} as const;
