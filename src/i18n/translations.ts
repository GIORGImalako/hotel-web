import type { SupportedLocale, TranslationDictionary } from '../types/i18n';

function formatEnglishPlural(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

function formatRussianPlural(
  count: number,
  one: string,
  few: string,
  many: string
): string {
  const abs = Math.abs(count);
  const mod100 = abs % 100;
  const mod10 = abs % 10;
  if (mod100 >= 11 && mod100 <= 14) {
    return `${count} ${many}`;
  }
  if (mod10 === 1) {
    return `${count} ${one}`;
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return `${count} ${few}`;
  }
  return `${count} ${many}`;
}

export const TRANSLATIONS: Readonly<Record<SupportedLocale, TranslationDictionary>> = {
  en: {
    meta: {
      title: 'HOTEL + | Ultra-Luxury Sanctuary & Thermal Spa',
      description:
        'HOTEL + — An architectural sanctuary of obsidian stone, mineral thermal springs, skyline infinity waters, and private Michelin hospitality.',
    },
    nav: {
      sanctuaryTag: 'Zurich Sanctuary',
      about: 'About',
      amenities: 'Amenities',
      suites: 'Suites',
      contact: 'Contact',
      bookNow: 'Book Now',
      bookYourSanctuary: 'Book Your Sanctuary',
      primaryNavAria: 'Primary Navigation',
      mobileNavAria: 'Mobile Navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageSwitcherAria: 'Select website language',
      switchToLightAria: 'Switch to luxury light mode',
      switchToDarkAria: 'Switch to signature dark mode',
    },
    hero: {
      badge: 'Five-Star Obsidian Sanctuary · Zurich',
      headlinePrimary: 'Where Quiet Power',
      headlineAccent: 'Becomes Art.',
      subtitle:
        'Forty-four floors of smoked limestone, subterranean geothermal mineral springs, and sovereign residential suites reserved for guests who prize absolute discretion.',
      discoverPhilosophy: 'Discover The Philosophy',
      exploreSuites: 'Explore Suites',
      quickCheckAria: 'Quick availability search',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      guests: 'Guests',
      checkInAria: 'Check-in date',
      checkOutAria: 'Check-out date',
      guestsAria: 'Number of guests',
      checkAvailability: 'Check Availability',
      imageAlt: 'HOTEL + illuminated dark limestone architectural facade at dusk',
    },
    philosophy: {
      eyebrow: 'The Hotel + Philosophy',
      titlePrimary: 'Architectural Privacy,',
      titleAccent: 'Curated Thermal Stillness.',
      description:
        'Conceived as a private monolith of brushed bronze, volcanic basalt, and acoustic calm, HOTEL + eliminates the noise of conventional luxury. Every arrival is choreographed through private subterranean portals, unhurried time, and restorative elemental rituals.',
      items: {
        butler: {
          eyebrow: '01 · Discreet Mastery',
          title: '24/7 Butler Service',
          metric: '1 : 1 Ratio',
          description:
            'Every residence is paired with a dedicated residential butler trained in anticipatory, unscripted hospitality — from private garment pressing to twilight terrace staging.',
        },
        dining: {
          eyebrow: '02 · Culinary Craft',
          title: 'Michelin-Star Dining',
          metric: 'Two Stars',
          description:
            'Savor charcoal-kissed seasonal tasting menus at Atelier Aurelia, accompanied by rare cellar allocations curated by our Master Sommelier.',
        },
        thermal: {
          eyebrow: '03 · Restorative Waters',
          title: 'Private Thermal Sanctuary',
          metric: '1,800 m²',
          description:
            'Carved from black basalt beneath the tower, our mineral-rich geothermal springs and skyline hydro-pools restore circadian balance in whisper-quiet privacy.',
        },
      },
    },
    wellness: {
      eyebrow: 'Signature Wellness & Amenities',
      titlePrimary: 'Water, Heat &',
      titleAccent: 'Restoration',
      subtitle:
        'Three private sanctuaries reserved exclusively for HOTEL + residents and invited salon members.',
      tablistAria: 'Signature Wellness Facilities',
      residentPrivilege: 'Resident Privilege',
      expandDetails: 'Expand Sanctuary Details',
      reserveWithStay: 'Reserve With Stay',
      closeDetailsAria: 'Close sanctuary details',
      curatorRitualNote: 'Curator Ritual Note',
      hoursPrefix: 'Hours:',
      addToStay: 'Add To Stay Reservation',
      items: {
        'infinity-pool': {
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
          imageAlt: 'Rooftop skyline infinity pool illuminated at dusk overlooking the city',
        },
        'hot-springs': {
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
          imageAlt: 'Atmospheric dark stone geothermal hot spring thermal bath with rising mist',
        },
        'fitness-sanctuary': {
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
          imageAlt: 'Moody luxury private gym studio with architectural lighting and training equipment',
        },
      },
    },
    suites: {
      eyebrow: 'Private Residences & Suites',
      titlePrimary: 'Sculpted For',
      titleAccent: 'Quiet Dominion',
      filterGroupAria: 'Filter suites by residence style',
      filters: {
        all: 'All Residences',
        skyline: 'Skyline Views',
        thermal: 'Thermal Access',
        penthouse: 'Penthouse',
      },
      perNight: 'per night',
      sqmUnit: 'm²',
      sqftUnit: 'ft²',
      upToGuestsPrefix: 'Up to',
      complimentaryNote: 'Complimentary Breakfast & Thermal Access',
      reserveSuite: 'Reserve Suite',
      items: {
        'nocturne-courtyard': {
          name: 'Nocturne Courtyard Suite',
          tagline: 'Hushed smoked-oak sanctuary overlooking the candlelit bamboo atrium.',
          bedType: 'Emperor King',
          view: 'Zen Atrium & Reflection Pool',
          floor: 'Levels 08 – 14',
          imageAlt: 'Nocturne Courtyard Suite featuring warm ambient lighting and custom upholstered king bed',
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
        'sovereign-skyline': {
          name: 'Sovereign Skyline Suite',
          tagline: 'Corner glass residence commanding 270-degree nocturnal skyline views.',
          bedType: 'Emperor King + Salon',
          view: '270° Panoramic Skyline',
          floor: 'Levels 26 – 35',
          imageAlt: 'Sovereign Skyline Suite with floor-to-ceiling windows and bespoke lounge seating',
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
        'imperial-thermal': {
          name: 'Imperial Thermal Residence',
          tagline: 'Private in-suite mineral soaking terrace fed directly from our geothermal spring.',
          bedType: 'Two Emperor Kings',
          view: 'Private Terrace & City Lights',
          floor: 'Levels 18 – 24',
          imageAlt: 'Imperial Thermal Residence bedroom suite with warm moody timber and silk accents',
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
        'obsidian-penthouse': {
          name: 'The Obsidian Penthouse',
          tagline: 'Crown-floor architectural masterpiece with private dining salon and infinity loggia.',
          bedType: 'Three Master Suites',
          view: '360° Crown Horizon',
          floor: 'Level 44 (Private Key)',
          imageAlt: 'The Obsidian Penthouse master lounge with dark designer upholstery and warm gold accents',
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
      },
    },
    booking: {
      conciergeEyebrow: 'Private Concierge Desk',
      modalTitle: 'Curate Your Sanctuary Stay',
      confirmedTitle: 'Reservation Confirmed',
      closeAria: 'Close booking dialog',
      step1: '1. Stay Dates & Residence',
      step2: '2. Curated Sanctuary Enhancements',
      step3: '3. Guest Registration',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      selectedSuite: 'Selected Suite',
      selectSuiteAria: 'Select suite',
      guestsLabelPrefix: 'Guests',
      maxShort: 'Max',
      guestsAria: 'Guests in booking',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Elena Rostova',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'elena@private-office.ch',
      phoneLabel: 'Private Phone *',
      phonePlaceholder: '+41 44 500 12 34',
      arrivalLabel: 'Arrival Window',
      arrivalAria: 'Arrival Window',
      specialRequestsLabel: 'Bespoke Requests & Dietary Notes',
      specialRequestsPlaceholder:
        'Pillow firmness, private thermal time slot, chilled Krug on arrival...',
      arrivalOptions: [
        '15:00 · Standard Sanctuary Arrival',
        '17:00 · Sunset Reception',
        '19:00 · Evening Concierge Meet',
        '21:00 · Late Night Private Check-in',
        'Private Transfer · Coordinate via Chauffeur',
      ],
      pricingUnits: {
        perStay: 'per stay',
        perNight: 'per night',
        perGuest: 'per guest',
      },
      summaryNightRateSeparator: '/night',
      conciergeTaxLabel: 'Concierge Service & City Taxes (12%)',
      estimatedTotalLabel: 'Estimated Total',
      confirmReservation: 'Confirm Reservation',
      guaranteeNote: 'No charge today · Flexible cancellation 48h prior',
      errors: {
        checkIn: 'Please select a check-in date.',
        checkOut: 'Check-out must be at least 1 night after check-in.',
        maxGuests: '{suite} accommodates up to {max} guests.',
        guestName: 'Please enter your full name.',
        guestEmail: 'Please enter a valid email address.',
        guestPhone: 'Please provide a reachable phone number.',
      },
      confirmation: {
        referencePrefix: 'Reference',
        awaitArrivalPrefix: 'We Await Your Arrival,',
        dispatchedPrefix:
          'Your private butler has prepared your dossier and dispatched a signed itinerary to',
        dispatchedSuffix: '.',
        residenceLabel: 'Residence',
        occupancyLabel: 'Occupancy',
        checkInLabel: 'Check-in',
        checkOutLabel: 'Check-out',
        includedEnhancements: 'Included Bespoke Enhancements',
        guaranteedTotal: 'Guaranteed Stay Total',
        modifyPreferences: 'Modify Preferences',
        returnToHotel: 'Return To HOTEL +',
      },
      addons: {
        'private-cabana': {
          name: 'Skyline Infinity Private Cabana',
          category: 'Poolside Privilege',
          description:
            'Full-day reservation of a heated draped cabana overlooking the city with chilled Dom Pérignon Vintage.',
          detail: 'Includes 1 bottle Vintage Champagne & artisanal fruit platter',
        },
        'obsidian-ritual': {
          name: '90-Min Obsidian Thermal Ritual',
          category: 'Thermal Spa',
          description:
            'Private basalt hot-stone massage paired with exclusive after-hours access to a hinoki soaking alcove.',
          detail: '90 minutes · Private thermal suite included',
        },
        'michelin-tasting': {
          name: "Atelier Aurelia Chef's Tasting",
          category: 'Michelin Gastronomy',
          description:
            'Nine-course nocturnal tasting menu at our two-Michelin-starred dining room with reserve wine pairing.',
          detail: 'Guaranteed prime salon seating at 20:00',
        },
        'maybach-transfer': {
          name: 'Chauffeur Maybach S-Class Transfer',
          category: 'Private Arrival',
          description:
            'Tarmac or terminal meet-and-greet with chilled espresso, scented towels, and express in-suite check-in.',
          detail: 'Round-trip private airport or helipad transfer',
        },
      },
    },
    footer: {
      brandDescription:
        'Architectural Stillness. Sovereign Hospitality. A secluded five-star sanctuary of obsidian stone, geothermal thermal baths, and Michelin dining above Lake Zurich.',
      requestPrivateResidence: 'Request Private Residence',
      conciergeHeading: '24/7 Concierge',
      sanctuaryHeading: 'Sanctuary',
      dispatchHeading: 'Private Dispatch',
      dispatchDescription:
        'Receive seasonal salon invitations, Michelin guest-chef residencies, and private penthouse releases.',
      dispatchPlaceholder: 'Private email address',
      dispatchInputAria: 'Email for private dispatch',
      dispatchSubmitAria: 'Subscribe to Private Dispatch',
      joinButton: 'Join',
      dispatchSuccess: 'Added to the HOTEL + Private Dispatch list.',
      dispatchError: 'Please enter a valid email address.',
      addressLine1: '108 Obsidian Promenade',
      addressLine2: '8001 Zurich · Financial & Lakefront District',
      checkInTime: '15:00 Check-in · 12:00 Late Departure',
      copyrightSuffix: 'HOTEL + Sanctuary Holdings. All rights reserved.',
    },
    grammar: {
      formatGuests: (count: number) => formatEnglishPlural(count, 'Guest', 'Guests'),
      formatNights: (count: number) => formatEnglishPlural(count, 'Night', 'Nights'),
    },
  },

  // ==========================================================================
  // GEORGIAN (KA / ქართული) — Formal 5-Star Hospitality Phrasing
  // ==========================================================================
  ka: {
    meta: {
      title: 'HOTEL + | ულტრა-ლუქს სანქტუარი და თერმული სპა',
      description:
        'HOTEL + — ობსიდიანის არქიტექტურული სანქტუარი, მინერალური თერმული წყაროები, ცათამბჯენის ინფინიტი აუზი და მიშლენის ვარსკვლავიანი გასტრონომია.',
    },
    nav: {
      sanctuaryTag: 'ციურიხის სანქტუარი',
      about: 'შესახებ',
      amenities: 'სერვისები',
      suites: 'ლუქსები',
      contact: 'კონტაქტი',
      bookNow: 'დაჯავშნა',
      bookYourSanctuary: 'დაჯავშნეთ რეზიდენცია',
      primaryNavAria: 'მთავარი ნავიგაცია',
      mobileNavAria: 'მობილური ნავიგაცია',
      openMenuAria: 'ნავიგაციის მენიუს გახსნა',
      closeMenuAria: 'ნავიგაციის მენიუს დახურვა',
      languageSwitcherAria: 'აირჩიეთ საიტის ენა',
      switchToLightAria: 'ნათელ რეჟიმზე გადართვა',
      switchToDarkAria: 'ბნელ რეჟიმზე გადართვა',
    },
    hero: {
      badge: 'ხუთვარსკვლავიანი ობსიდიანის სანქტუარი · ციურიხი',
      headlinePrimary: 'სადაც მშვიდი ძალა',
      headlineAccent: 'ხელოვნებად იქცევა.',
      subtitle:
        'ორმოცდაოთხი სართული შებოლილი კირქვის, მიწისქვეშა გეოთერმული მინერალური წყაროებისა და სუვერენული საცხოვრებელი ლუქსებისა — სტუმრებისთვის, რომლებიც აფასებენ სრულ დისკრეციას.',
      discoverPhilosophy: 'გაეცანით ფილოსოფიას',
      exploreSuites: 'ლუქსების ნახვა',
      quickCheckAria: 'თავისუფალი ნომრების სწრაფი შემოწმება',
      checkIn: 'შესვლა',
      checkOut: 'გასვლა',
      guests: 'სტუმრები',
      checkInAria: 'შესვლის თარიღი',
      checkOutAria: 'გასვლის თარიღი',
      guestsAria: 'სტუმრების რაოდენობა',
      checkAvailability: 'შემოწმება',
      imageAlt: 'HOTEL +-ის განათებული მუქი კირქვის არქიტექტურული ფასადი შებინდებისას',
    },
    philosophy: {
      eyebrow: 'Hotel +-ის ფილოსოფია',
      titlePrimary: 'არქიტექტურული კონფიდენციალურობა,',
      titleAccent: 'დახვეწილი თერმული სიმშვიდე.',
      description:
        'დაპროექტებული როგორც გაპრიალებული ბრინჯაოს, ვულკანური ბაზალტისა და აკუსტიკური სიმშვიდის კერძო მონოლითი, HOTEL + აქრობს ტრადიციული ფუფუნების ხმაურს. ყოველი ჩამოსვლა დაგეგმილია კერძო მიწისქვეშა პორტალების, აუჩქარებელი დროისა და გამაჯანსაღებელი რიტუალების მეშვეობით.',
      items: {
        butler: {
          eyebrow: '01 · დისკრეტული ოსტატობა',
          title: '24/7 ბატლერის სერვისი',
          metric: '1 : 1 თანაფარდობა',
          description:
            'ყოველ რეზიდენციას ემსახურება პერსონალური ბატლერი, რომელიც წინასწარ ზრუნავს თქვენს კომფორტზე — სამოსის მოვლიდან საღამოს ტერასის მომზადებამდე.',
        },
        dining: {
          eyebrow: '02 · კულინარიული ხელოვნება',
          title: 'მიშლენის რესტორანი',
          metric: 'ორი ვარსკვლავი',
          description:
            'დააგემოვნეთ Atelier Aurelia-ს სეზონური მენიუ, რომელსაც ამშვენებს ჩვენი მთავარი სომელიეს მიერ შერჩეული იშვიათი მარნის კოლექციები.',
        },
        thermal: {
          eyebrow: '03 · გამაჯანსაღებელი წყლები',
          title: 'კერძო თერმული სანქტუარი',
          metric: '1,800 მ²',
          description:
            'კოშკის ქვეშ შავ ბაზალტში გამოკვეთილი მინერალური გეოთერმული წყაროები და პანორამული ჰიდრო-აუზები აღადგენენ ბუნებრივ ბალანსს სრულ სიმშვიდეში.',
        },
      },
    },
    wellness: {
      eyebrow: 'ველნესი და კერძო ინფრასტრუქტურა',
      titlePrimary: 'წყალი, სითბო და',
      titleAccent: 'აღდგენა',
      subtitle:
        'სამი კერძო სივრცე, განკუთვნილი მხოლოდ HOTEL +-ის რეზიდენტებისა და მოწვეული სალონის წევრებისთვის.',
      tablistAria: 'ველნეს სივრცეები',
      residentPrivilege: 'რეზიდენტის პრივილეგია',
      expandDetails: 'დეტალების გახსნა',
      reserveWithStay: 'დაჯავშნეთ ნომერთან ერთად',
      closeDetailsAria: 'დეტალური ფანჯრის დახურვა',
      curatorRitualNote: 'კურატორის რიტუალური რეკომენდაცია',
      hoursPrefix: 'სამუშაო საათები:',
      addToStay: 'ჯავშანში დამატება',
      items: {
        'infinity-pool': {
          tabLabel: 'ცათამბჯენის ინფინიტი აუზი',
          badge: '42-ე სართული · თბება მთელი წელი',
          title: 'ცათამბჯენის ინფინიტი აუზი',
          subtitle: 'ღამის ჰორიზონტზე გადაკიდებული პანორამული წყლის სივრცე.',
          temperatureOrStat: '30°C / 86°F',
          hours: 'ყოველდღე 06:00 – 23:30',
          shortDescription:
            'მთელი წლის განმავლობაში 30°C-მდე გათბობილი 28-მეტრიანი ობსიდიანის აუზი ჰარმონიულად ერწყმის ღამის ქალაქის ხედს — კერძო კაბანებითა და შამპანურის სერვისით.',
          fullDescription:
            '42-ე სართულის არქიტექტურულ კონსოლზე განთავსებული აუზი აერთიანებს აკუსტიკურ სიმშვიდეს და ქალაქის პანორამულ ხედებს. სტუმრებს შეუძლიათ დაჯავშნონ კერძო კაბანები თბილი ბაზალტის შეზლონგებითა და პერსონალური სომელიეს მომსახურებით.',
          highlights: [
            'მთელი წელი 30°C / 86°F ტემპერატურა უქლორო UV-მინერალური ფილტრაციით',
            'რვა ფარდით დაცული კერძო კაბანა თბილი ბაზალტის შეზლონგებით',
            'პირადი სომელიე, ვინტაჟური შამპანური და დღის კულინარიული სერვისი',
            'მხოლოდ სრულწლოვანთა საღამოს ცურვა 20:00 საათიდან წყალქვეშა განათებით',
          ],
          metrics: [
            { label: 'წყლის ტემპ.', value: '30°C / 86°F' },
            { label: 'სიგრძე', value: '28 მეტრი' },
            { label: 'სიმაღლე', value: 'სართული 42' },
            { label: 'კაბანები', value: '8 კერძო' },
          ],
          ritualNote:
            'ჩვენი ასისტენტები ყოველ საათში განაახლებენ ევკალიპტის გრილ პირსახოცებს, მინერალურ მზისგან დამცავ საშუალებებს და მცენარეულ ნაყენებს.',
          imageAlt: 'სახურავის პანორამული ინფინიტი აუზი ქალაქის ხედით შებინდებისას',
        },
        'hot-springs': {
          tabLabel: 'გეოთერმული წყაროები',
          badge: 'მიწისქვეშა სარდაფი · მინერალური თერმა',
          title: 'გეოთერმული წყაროები',
          subtitle: 'ბუნებრივი მინერალური თერმული აბაზანები მუქ ვულკანურ ბაზალტში.',
          temperatureOrStat: '40°C / 104°F',
          hours: 'ყოველდღე 07:00 – 23:00',
          shortDescription:
            'ღრმა მიწისქვეშა წყაროებიდან ამომავალი და 40°C-ზე შენარჩუნებული თერმული აუზები გთავაზობთ მაგნიუმით მდიდარ აბაზანებს, კედრის ჰიდროთერაპიასა და სანთლების სიმშვიდეს.',
          fullDescription:
            'იაპონური ონსენის ტრადიციებითა და ევროპული კურჰაუსის არქიტექტურით შთაგონებული თერმული კომპლექსი ორ მიწისქვეშა დონეს მოიცავს. სტუმრები თანმიმდევრულად გადიან 40°C მინერალურ აბაზანას, 11°C ყინულოვან შადრევანსა და ჰინოკის კერძო კაბინებს.',
          highlights: [
            'ბუნებრივი მინერალური გეოთერმული წყლები 40°C / 104°F ტემპერატურით',
            'სანთლებით განათებული ბაზალტისა და ჰინოკის კერძო სივრცეები წყვილებისთვის',
            'კონტრასტული ჰიდროთერაპია 11°C ცივი აუზითა და ტროპიკული შხაპით',
            'სრული სიჩუმის პოლიტიკა და იაპონური იუზუსა და ქერის თბილი ჩაის ბარი',
          ],
          metrics: [
            { label: 'თერმული ტემპ.', value: '40°C / 104°F' },
            { label: 'ცივი აუზი', value: '11°C / 52°F' },
            { label: 'მინერალები', value: 'Mg · Si · Ca' },
            { label: 'კერძო ლუქსი', value: '6 ჰინოკი' },
          ],
          ritualNote:
            'გირჩევთ 15-წუთიან თერმულ ჩაძირვას, რასაც მოჰყვება 90-წამიანი ყინულოვანი შხაპი და 10-წუთიანი დასვენება თბილ ობსიდიანის საწოლებზე.',
          imageAlt: 'მუქი ქვის გეოთერმული თერმული აბაზანა ორთქლითა და ატმოსფერული განათებით',
        },
        'fitness-sanctuary': {
          tabLabel: 'Apex ფიტნეს სტუდია',
          badge: 'სართული 05 · 24/7 კერძო წვდომა',
          title: 'Apex ფიტნეს სტუდია',
          subtitle: 'ბიომეტრიული ვარჯიში, შავ-ოქროსფერი ტრენაჟორები და კრიო-აღდგენა.',
          temperatureOrStat: '24/7 ბარათით',
          hours: 'ღიაა 24 საათი',
          shortDescription:
            'მატი შავი და მოოქროვილი Technogym Artis აღჭურვილობით დაკომპლექტებული კერძო დარბაზი აერთიანებს მეტაბოლურ დიაგნოსტიკას, ძალოსნობის ზონას და ინფრაწითელ რელაქს ლაუნჯს.',
          fullDescription:
            'შექმნილია სტუმრებისთვის, რომლებიც მოგზაურობისასაც ინარჩუნებენ სრულყოფილ სპორტულ რეჟიმს. სტუდიაში შეზღუდულია დამსწრეთა რაოდენობა მშვიდი ფოკუსისთვის, ხოლო სპორტული სამოსის რეცხვა და პერსონალური მწვრთნელები ხელმისაწვდომია 24 საათის განმავლობაში.',
          highlights: [
            'Technogym Artis კარდიო და სპეციალური თითბერით მოპირკეთებული ძალოსნობის ზონა',
            'პილატესის რეფორმერების დარბაზი და პანორამული იოგას პავილიონი',
            'კრიოთერაპიის კამერა, კომპრესიული აღდგენა და ინფრაწითელი გაჭიმვის ზონა',
            'მასტერ მწვრთნელები, ფიზიოთერაპევტები და ინდივიდუალური ელექტროლიტური კოქტეილები',
          ],
          metrics: [
            { label: 'წვდომა', value: '24 / 7' },
            { label: 'ფართობი', value: '640 მ²' },
            { label: 'აღჭურვილობა', value: 'Technogym Artis' },
            { label: 'აღდგენა', value: 'კრიო და IR' },
          ],
          ritualNote:
            'დატოვეთ სავარჯიშო სამოსი გასახდელში — ჩვენი კონსიერჟი სამ საათში დაგიბრუნებთ სრულად მოწესრიგებულს.',
          imageAlt: 'დახვეწილი მუქი ფიტნეს სტუდია არქიტექტურული განათებითა და ტრენაჟორებით',
        },
      },
    },
    suites: {
      eyebrow: 'კერძო რეზიდენციები და ლუქსები',
      titlePrimary: 'შექმნილი',
      titleAccent: 'მშვიდი უპირატესობისთვის',
      filterGroupAria: 'ლუქსების გაფილტვრა კატეგორიის მიხედვით',
      filters: {
        all: 'ყველა რეზიდენცია',
        skyline: 'პანორამული ხედი',
        thermal: 'თერმული წვდომა',
        penthouse: 'პენტჰაუსი',
      },
      perNight: 'ღამეში',
      sqmUnit: 'მ²',
      sqftUnit: 'ფუტი²',
      upToGuestsPrefix: 'მაქს.',
      complimentaryNote: 'უფასო საუზმე და თერმული წვდომა',
      reserveSuite: 'ლუქსის დაჯავშნა',
      items: {
        'nocturne-courtyard': {
          name: 'Nocturne ეზოს ლუქსი',
          tagline: 'შებოლილი მუხის მყუდრო სანქტუარი ბამბუკის ატრიუმის ხედით.',
          bedType: 'Emperor King',
          view: 'ძენის ატრიუმი და აუზი',
          floor: 'სართულები 08 – 14',
          imageAlt: 'Nocturne ეზოს ლუქსი თბილი განათებით და კომფორტული საწოლით',
          highlights: [
            'Nero Marquina მარმარილოს ღრმა აბაზანა',
            'პირდაპირი კერძო ლიფტი გეოთერმულ წყაროებთან',
            'ხელით ნაქსოვი აბრეშუმის ხალიჩა და სრული დაბნელების ფარდები',
          ],
          amenities: [
            '24/7 ბატლერის სერვისი',
            'უფასო თერმული წვდომა',
            'კურირებული მინი-ბარი',
            'Dyson და Aesop ნაკრები',
          ],
        },
        'sovereign-skyline': {
          name: 'Sovereign პანორამული ლუქსი',
          tagline: 'კუთხის მინის რეზიდენცია ქალაქის 270-გრადუსიანი ღამის ხედით.',
          bedType: 'Emperor King + სალონი',
          view: '270° პანორამული ხედი',
          floor: 'სართულები 26 – 35',
          imageAlt: 'Sovereign პანორამული ლუქსი პანორამული ფანჯრებითა და დასასვენებელი სივრცით',
          highlights: [
            'ცალკე მისაღები სალონი და სასადილო ნიშა',
            'თითბერის ესპრესოსა და კოქტეილის ატელიე',
            'ორთქლის შხაპი პანორამული ქალაქის ხედით',
          ],
          amenities: [
            '24/7 ბატლერის სერვისი',
            'პრიორიტეტული კაბანა',
            'მძღოლის ტრანსფერი',
            'სომელიეს პერსონალური შერჩევა',
          ],
        },
        'imperial-thermal': {
          name: 'Imperial თერმული რეზიდენცია',
          tagline: 'კერძო მინერალური თერმული ტერასა, უშუალოდ წყაროდან მომარაგებული.',
          bedType: 'ორი Emperor King',
          view: 'კერძო ტერასა და ქალაქი',
          floor: 'სართულები 18 – 24',
          imageAlt: 'Imperial თერმული რეზიდენციის საძინებელი თბილი ხის და აბრეშუმის აქცენტებით',
          highlights: [
            '40°C გათბობილი მინერალური ქვის აბაზანა კერძო ლოჯიაში',
            'მარმარილოთი მოპირკეთებული ორი გარდერობი',
            'კედრის მშრალი საუნა და არომა-ორთქლის კაბინა',
          ],
          amenities: [
            'ბატლერთა გუნდი',
            'ყოველდღიური საუზმე ნომერში',
            'ულიმიტო თერმული წვდომა',
            'სამოსის პრესინგი ჩართულია',
          ],
        },
        'obsidian-penthouse': {
          name: 'Obsidian პენტჰაუსი',
          tagline: 'ზედა სართულის არქიტექტურული შედევრი კერძო სალონითა და ლოჯიით.',
          bedType: 'სამი მასტერ-საძინებელი',
          view: '360° პანორამული ჰორიზონტი',
          floor: 'სართული 44 (კერძო გასაღები)',
          imageAlt: 'Obsidian პენტჰაუსის მთავარი დარბაზი მუქი დიზაინერული ავეჯით',
          highlights: [
            'პერსონალური ლიფტის ფოიე და როიალი',
            'რვაადგილიანი სასადილო Atelier Aurelia-ს მომსახურებით',
            'კერძო ტერასა ცეცხლის კერითა და ტელესკოპით',
          ],
          amenities: [
            'Maybach ტრანსფერი ორივე გზა',
            'პერსონალური შეფის ვახშამი',
            'პირადი უსაფრთხოების ესკორტი',
            '24/7 მთავარი ბატლერი',
          ],
        },
      },
    },
    booking: {
      conciergeEyebrow: 'კერძო კონსიერჟის სამსახური',
      modalTitle: 'დაგეგმეთ თქვენი ვიზიტი',
      confirmedTitle: 'ჯავშანი დადასტურებულია',
      closeAria: 'ჯავშნის ფანჯრის დახურვა',
      step1: '1. თარიღები და რეზიდენცია',
      step2: '2. ექსკლუზიური დამატებები',
      step3: '3. სტუმრის რეგისტრაცია',
      checkIn: 'შესვლა',
      checkOut: 'გასვლა',
      selectedSuite: 'არჩეული ლუქსი',
      selectSuiteAria: 'აირჩიეთ ლუქსი',
      guestsLabelPrefix: 'სტუმრები',
      maxShort: 'მაქს.',
      guestsAria: 'სტუმრების რაოდენობა ჯავშანში',
      fullNameLabel: 'სრული სახელი *',
      fullNamePlaceholder: 'ელენე როსტოვა',
      emailLabel: 'ელ. ფოსტა *',
      emailPlaceholder: 'elena@private-office.ch',
      phoneLabel: 'კონფიდენციალური ტელეფონი *',
      phonePlaceholder: '+41 44 500 12 34',
      arrivalLabel: 'ჩამოსვლის დრო',
      arrivalAria: 'ჩამოსვლის დრო',
      specialRequestsLabel: 'ინდივიდუალური სურვილები და დიეტა',
      specialRequestsPlaceholder:
        'ბალიშის ტიპი, თერმული სანქტუარის დრო, გაცივებული Krug ჩამოსვლისას...',
      arrivalOptions: [
        '15:00 · სტანდარტული დაბინავება',
        '17:00 · მზის ჩასვლის მიღება',
        '19:00 · საღამოს კონსიერჟის შეხვედრა',
        '21:00 · გვიანი კერძო დაბინავება',
        'კერძო ტრანსფერი · მძღოლთან შეთანხმებით',
      ],
      pricingUnits: {
        perStay: 'ვიზიტზე',
        perNight: 'ღამეში',
        perGuest: 'სტუმარზე',
      },
      summaryNightRateSeparator: '/ღამე',
      conciergeTaxLabel: 'კონსიერჟის მომსახურება და გადასახადები (12%)',
      estimatedTotalLabel: 'სავარაუდო ჯამი',
      confirmReservation: 'ჯავშნის დადასტურება',
      guaranteeNote: 'დღეს გადახდა არ ხდება · უფასო გაუქმება 48 საათით ადრე',
      errors: {
        checkIn: 'გთხოვთ აირჩიოთ შესვლის თარიღი.',
        checkOut: 'გასვლის თარიღი უნდა იყოს მინიმუმ 1 ღამით გვიან.',
        maxGuests: '{suite} იტევს მაქსიმუმ {max} სტუმარს.',
        guestName: 'გთხოვთ შეიყვანოთ სრული სახელი.',
        guestEmail: 'გთხოვთ შეიყვანოთ სწორი ელ. ფოსტა.',
        guestPhone: 'გთხოვთ მიუთითოთ მოქმედი ტელეფონის ნომერი.',
      },
      confirmation: {
        referencePrefix: 'ჯავშნის კოდი',
        awaitArrivalPrefix: 'მოუთმენლად გელით,',
        dispatchedPrefix:
          'თქვენმა პერსონალურმა ბატლერმა მოამზადა დოსიე და გაგზავნა დადასტურებული მარშრუტი მისამართზე',
        dispatchedSuffix: '.',
        residenceLabel: 'რეზიდენცია',
        occupancyLabel: 'განთავსება',
        checkInLabel: 'შესვლა',
        checkOutLabel: 'გასვლა',
        includedEnhancements: 'არჩეული ექსკლუზიური სერვისები',
        guaranteedTotal: 'გარანტირებული ჯამი',
        modifyPreferences: 'მონაცემების შეცვლა',
        returnToHotel: 'HOTEL +-ზე დაბრუნება',
      },
      addons: {
        'private-cabana': {
          name: 'ინფინიტი აუზის კერძო კაბანა',
          category: 'აუზის პრივილეგია',
          description:
            'მთელი დღით დაჯავშნილი თბილი კაბანა ქალაქის ხედით და გაცივებული Dom Pérignon Vintage-ით.',
          detail: 'მოიცავს 1 ბოთლ ვინტაჟურ შამპანურს და ხილის ასორტს',
        },
        'obsidian-ritual': {
          name: '90-წუთიანი ობსიდიანის თერმული რიტუალი',
          category: 'თერმული სპა',
          description:
            'ცხელი ბაზალტის ქვების მასაჟი და ექსკლუზიური საღამოს წვდომა ჰინოკის აბაზანაზე.',
          detail: '90 წუთი · კერძო თერმული სივრცე ჩართულია',
        },
        'michelin-tasting': {
          name: 'Atelier Aurelia-ს შეფის სადეგუსტაციო მენიუ',
          category: 'მიშლენის გასტრონომია',
          description:
            'ცხრაკერძიანი საღამოს მენიუ ჩვენს ორვარსკვლავიან რესტორანში სომელიეს შერჩეული ღვინით.',
          detail: 'გარანტირებული მაგიდა მთავარ სალონში 20:00 საათზე',
        },
        'maybach-transfer': {
          name: 'Maybach S-Class მძღოლის ტრანსფერი',
          category: 'კერძო დახვედრა',
          description:
            'აეროპორტში დახვედრა ცივი ესპრესოთი, სურნელოვანი პირსახოცებით და ნომერში ექსპრეს რეგისტრაციით.',
          detail: 'ორმხრივი კერძო ტრანსფერი აეროპორტიდან ან ვერტოდრომიდან',
        },
      },
    },
    footer: {
      brandDescription:
        'არქიტექტურული სიმშვიდე და სუვერენული მასპინძლობა. ხუთვარსკვლავიანი სანქტუარი ციურიხის ტბის თავზე — ობსიდიანის არქიტექტურით, თერმული წყაროებითა და მიშლენის სამზარეულოთი.',
      requestPrivateResidence: 'კერძო რეზიდენციის მოთხოვნა',
      conciergeHeading: '24/7 კონსიერჟი',
      sanctuaryHeading: 'სანქტუარი',
      dispatchHeading: 'კერძო ბიულეტენი',
      dispatchDescription:
        'მიიღეთ სეზონური სალონის მოწვევები, მოწვეული შეფ-მზარეულების საღამოები და პენტჰაუსის ექსკლუზიური შეთავაზებები.',
      dispatchPlaceholder: 'ელ. ფოსტა',
      dispatchInputAria: 'ელ. ფოსტა კერძო ბიულეტენისთვის',
      dispatchSubmitAria: 'კერძო ბიულეტენზე გამოწერა',
      joinButton: 'გამოწერა',
      dispatchSuccess: 'თქვენ წარმატებით დაემატეთ HOTEL +-ის კერძო სიას.',
      dispatchError: 'გთხოვთ შეიყვანოთ სწორი ელ. ფოსტის მისამართი.',
      addressLine1: '108 Obsidian Promenade',
      addressLine2: '8001 ციურიხი · ფინანსური და ტბისპირა უბანი',
      checkInTime: '15:00 შესვლა · 12:00 გვიანი გასვლა',
      copyrightSuffix: 'HOTEL + Sanctuary Holdings. ყველა უფლება დაცულია.',
    },
    grammar: {
      formatGuests: (count: number) => `${count} სტუმარი`,
      formatNights: (count: number) => `${count} ღამე`,
    },
  },

  // ==========================================================================
  // RUSSIAN (RU / Русский) — Formal 5-Star Hospitality Phrasing
  // ==========================================================================
  ru: {
    meta: {
      title: 'HOTEL + | Ультра-люкс резиденция и термальный спа',
      description:
        'HOTEL + — архитектурное убежище из чёрного обсидиана, геотермальные минеральные источники, панорамный бассейн-инфинити и гастрономия уровня Мишлен.',
    },
    nav: {
      sanctuaryTag: 'Убежище в Цюрихе',
      about: 'О нас',
      amenities: 'Услуги',
      suites: 'Люксы',
      contact: 'Контакты',
      bookNow: 'Бронировать',
      bookYourSanctuary: 'Забронировать визит',
      primaryNavAria: 'Основная навигация',
      mobileNavAria: 'Мобильная навигация',
      openMenuAria: 'Открыть меню навигации',
      closeMenuAria: 'Закрыть меню навигации',
      languageSwitcherAria: 'Выбрать язык сайта',
      switchToLightAria: 'Переключить на светлую тему',
      switchToDarkAria: 'Переключить на тёмную тему',
    },
    hero: {
      badge: 'Пятизвёздочная резиденция · Цюрих',
      headlinePrimary: 'Где тихая сила',
      headlineAccent: 'стала искусством.',
      subtitle:
        'Сорок четыре этажа дымчатого известняка, подземные геотермальные источники и приватные апартаменты для гостей, ценящих безупречную конфиденциальность.',
      discoverPhilosophy: 'Философия отеля',
      exploreSuites: 'Выбрать люкс',
      quickCheckAria: 'Быстрый подбор дат проживания',
      checkIn: 'Заезд',
      checkOut: 'Выезд',
      guests: 'Гости',
      checkInAria: 'Дата заезда',
      checkOutAria: 'Дата выезда',
      guestsAria: 'Количество гостей',
      checkAvailability: 'Проверить даты',
      imageAlt: 'Подсвеченный архитектурный фасад HOTEL + из тёмного известняка на закате',
    },
    philosophy: {
      eyebrow: 'Философия Hotel +',
      titlePrimary: 'Архитектурная приватность,',
      titleAccent: 'гармония термального покоя.',
      description:
        'Задуманный как приватный монолит из матовой бронзы, вулканического базальта и абсолютной тишины, HOTEL + избавляет от суеты привычной роскоши. Каждое прибытие выверено до мелочей — от подземных въездов до неспешных восстановительных ритуалов.',
      items: {
        butler: {
          eyebrow: '01 · Безупречный такт',
          title: 'Персональный батлер 24/7',
          metric: 'Соотношение 1 : 1',
          description:
            'К каждым апартаментам закреплён персональный дворецкий, владеющий искусством предупредительного сервиса — от ухода за гардеробом до подготовки вечерней террасы.',
        },
        dining: {
          eyebrow: '02 · Высокая кухня',
          title: 'Ресторан уровня Мишлен',
          metric: 'Две звезды',
          description:
            'Откройте сезонные дегустационные сеты в Atelier Aurelia в сопровождении редких винтажей, отобранных нашим главным сомелье.',
        },
        thermal: {
          eyebrow: '03 · Живая вода',
          title: 'Приватный термальный спа',
          metric: '1 800 м²',
          description:
            'Высеченные в чёрном базальте под башней геотермальные минеральные купели и небесные гидробассейны восстанавливают баланс в полной тишине.',
        },
      },
    },
    wellness: {
      eyebrow: 'Велнес и привилегии',
      titlePrimary: 'Вода, тепло и',
      titleAccent: 'обновление',
      subtitle:
        'Три закрытых пространства, доступных исключительно резидентам HOTEL + и почётным членам клуба.',
      tablistAria: 'Фирменные велнес-зоны',
      residentPrivilege: 'Привилегия резидента',
      expandDetails: 'Подробнее о пространстве',
      reserveWithStay: 'Добавить к брони',
      closeDetailsAria: 'Закрыть окно деталей',
      curatorRitualNote: 'Рекомендация куратора ритуалов',
      hoursPrefix: 'Часы работы:',
      addToStay: 'Включить в бронирование',
      items: {
        'infinity-pool': {
          tabLabel: 'Панорамный бассейн',
          badge: '42-й этаж · Круглогодичный подогрев',
          title: 'Панорамный бассейн-инфинити',
          subtitle: 'Зеркальная гладь воды, парящая над огнями ночного горизонта.',
          temperatureOrStat: '30°C / 86°F',
          hours: 'Ежедневно 06:00 – 23:30',
          shortDescription:
            'Подогреваемый круглый год до шёлковых 30°C 28-метровый обсидиановый бассейн-инфинити сливается с ночным небом, окружённый приватными кабанами и сервисом винтажного шампанского.',
          fullDescription:
            'Расположенный на 42-м этаже панорамный бассейн соединяет акустическую тишину с захватывающим видом на город. Гости могут забронировать тёплые каменные кабаны с очагами, охлаждёнными полотенцами и прямым вызовом сомелье для подачи Dom Pérignon.',
          highlights: [
            'Подогрев круглый год до 30°C / 86°F и бесхлорная УФ-минеральная очистка',
            'Восемь приватных кабан с подогреваемыми шезлонгами из базальта',
            'Услуги сомелье у воды, винтажное шампанское и авторское меню весь день',
            'Вечерние часы только для взрослых с 20:00 с мягкой подводной подсветкой',
          ],
          metrics: [
            { label: 'Темп. воды', value: '30°C / 86°F' },
            { label: 'Длина', value: '28 метров' },
            { label: 'Высота', value: 'Этаж 42' },
            { label: 'Кабаны', value: '8 приватных' },
          ],
          ritualNote:
            'Охлаждённые полотенца с эвкалиптом, минеральная защита и травяные настои обновляются консьержами у бассейна каждый час.',
          imageAlt: 'Панорамный бассейн-инфинити на крыше отеля с видом на ночной город',
        },
        'hot-springs': {
          tabLabel: 'Геотермальные источники',
          badge: 'Подземный грот · Минеральные термы',
          title: 'Геотермальные источники',
          subtitle: 'Природные минеральные купели, высеченные в тёмном вулканическом базальте.',
          temperatureOrStat: '40°C / 104°F',
          hours: 'Ежедневно 07:00 – 23:00',
          shortDescription:
            'Наполненные водой глубоких минеральных горизонтов при температуре 40°C подземные купальни предлагают купели с магнием, кедровую гидротерапию и тишину при свечах.',
          fullDescription:
            'Вдохновлённый японскими ритуалами онсэн и европейскими курортами, комплекс занимает два тихих подземных уровня. Гости плавно переходят от 40°C минеральной купели к ледяной 11°C ванне, кедровой парной и приватным комнатам из кипариса хиноки.',
          highlights: [
            'Природная геотермальная минеральная вода стабильной температуры 40°C / 104°F',
            'Приватные ниши из базальта и дерева хиноки при свечах для двоих',
            'Контрастный цикл с купелью 11°C и тропическим туманным душем',
            'Режим абсолютной тишины и чайная церемония с тёплым юдзу и ячменным чаем',
          ],
          metrics: [
            { label: 'Терма', value: '40°C / 104°F' },
            { label: 'Ледяная купель', value: '11°C / 52°F' },
            { label: 'Минералы', value: 'Mg · Si · Ca' },
            { label: 'Приватные люксы', value: '6 хиноки' },
          ],
          ritualNote:
            'Мы рекомендуем 15 минут в термальной купели, затем 90 секунд в ледяной воде и 10 минут отдыха на тёплых обсидиановых кушетках.',
          imageAlt: 'Атмосферный каменный геотермальный бассейн с лёгким паром',
        },
        'fitness-sanctuary': {
          tabLabel: 'Фитнес-студия Apex',
          badge: 'Этаж 05 · Доступ 24/7 по карте',
          title: 'Фитнес-студия Apex',
          subtitle: 'Биометрический тренинг, зал Technogym Artis и крио-восстановление.',
          temperatureOrStat: '24/7 доступ',
          hours: 'Открыто круглосуточно',
          shortDescription:
            'Оснащённый матово-чёрной и золотой линейкой Technogym Artis закрытый фитнес-клуб объединяет метаболическую диагностику, силовую зону и инфракрасный лаунж.',
          fullDescription:
            'Созданный для гостей, не прерывающих тренировочный ритм в поездках, клуб ограничивает число посетителей для спокойной концентрации. Стирка спортивной формы, электролитные эликсиры и мастера-тренеры доступны круглосуточно.',
          highlights: [
            'Кардиолинейка Technogym Artis и гантельный ряд с латунной отделкой',
            'Зал пилатеса с реформерами и панорамный павильон для утренней йоги',
            'Криокамера, компрессионное восстановление и зона инфракрасного стретчинга',
            'Персональные тренеры, физиотерапевты и индивидуальные протеиновые коктейли',
          ],
          metrics: [
            { label: 'Режим', value: '24 / 7' },
            { label: 'Площадь', value: '640 м²' },
            { label: 'Оборудование', value: 'Technogym Artis' },
            { label: 'Рекавери', value: 'Крио и ИК' },
          ],
          ritualNote:
            'Оставьте спортивную форму в гардеробной номера — наш камердинер вернёт её идеально выглаженной в течение трёх часов.',
          imageAlt: 'Стильная тёмная фитнес-студия с архитектурной подсветкой и тренажёрами',
        },
      },
    },
    suites: {
      eyebrow: 'Приватные резиденции и люксы',
      titlePrimary: 'Созданы для',
      titleAccent: 'безупречного уединения',
      filterGroupAria: 'Фильтр люксов по стилю резиденции',
      filters: {
        all: 'Все резиденции',
        skyline: 'Панорамный вид',
        thermal: 'Термальный доступ',
        penthouse: 'Пентхаус',
      },
      perNight: 'за ночь',
      sqmUnit: 'м²',
      sqftUnit: 'фт²',
      upToGuestsPrefix: 'До',
      complimentaryNote: 'Завтрак и термальный спа включены',
      reserveSuite: 'Выбрать люкс',
      items: {
        'nocturne-courtyard': {
          name: 'Люкс Nocturne Courtyard',
          tagline: 'Тихая резиденция из дымчатого дуба с видом на бамбуковый атриум.',
          bedType: 'Emperor King',
          view: 'Дзен-атриум и пруд',
          floor: 'Этажи 08 – 14',
          imageAlt: 'Люкс Nocturne Courtyard с тёплым освещением и дизайнерской кроватью King',
          highlights: [
            'Глубокая ванна из чёрного мрамора Nero Marquina',
            'Прямой приватный лифт в геотермальные источники',
            'Шёлковые ковры ручной работы и шторы blackout',
          ],
          amenities: [
            'Батлер 24/7',
            'Свободный вход в термы',
            'Авторский мини-бар',
            'Набор Dyson и Aesop',
          ],
        },
        'sovereign-skyline': {
          name: 'Люкс Sovereign Skyline',
          tagline: 'Угловая стеклянная резиденция с обзором 270° на ночной город.',
          bedType: 'Emperor King + салон',
          view: 'Панорама 270°',
          floor: 'Этажи 26 – 35',
          imageAlt: 'Люкс Sovereign Skyline с панорамными окнами и гостиной зоной',
          highlights: [
            'Отдельная гостиная и приватная обеденная зона',
            'Латунная эспрессо-станция и коктейль-ателье',
            'Паровая душевая с панорамным видом на город',
          ],
          amenities: [
            'Батлер 24/7',
            'Приоритетная кабана',
            'Трансфер с водителем',
            'Подбор вин от сомелье',
          ],
        },
        'imperial-thermal': {
          name: 'Резиденция Imperial Thermal',
          tagline: 'Собственная термальная терраса с подачей воды прямо из источника.',
          bedType: 'Две Emperor King',
          view: 'Приватная терраса и огни',
          floor: 'Этажи 18 – 24',
          imageAlt: 'Спальня резиденции Imperial Thermal в тёплой отделке из дерева и шёлка',
          highlights: [
            'Каменная купель 40°C с минеральной водой на частной лоджии',
            'Две мраморные гардеробные галереи',
            'Кедровая сауна и арома-хаммам в апартаментах',
          ],
          amenities: [
            'Команда батлеров',
            'Ежедневный завтрак в люкс',
            'Безлимитный спа-доступ',
            'Уход за одеждой включён',
          ],
        },
        'obsidian-penthouse': {
          name: 'Пентхаус Obsidian',
          tagline: 'Архитектурный шедевр на верхнем этаже с салоном и террасой-инфинити.',
          bedType: 'Три мастер-спальни',
          view: 'Круговая панорама 360°',
          floor: 'Этаж 44 (личный ключ)',
          imageAlt: 'Гостиная пентхауса Obsidian с тёмной дизайнерской мебелью и золотыми акцентами',
          highlights: [
            'Индивидуальный лифтовой холл и кабинетный рояль',
            'Обеденный салон на восемь персон от Atelier Aurelia',
            'Лаунж с камином и телескопом на крыше',
          ],
          amenities: [
            'Трансфер на Maybach',
            'Ужин от шеф-повара включён',
            'Персональное сопровождение',
            'Старший батлер 24/7',
          ],
        },
      },
    },
    booking: {
      conciergeEyebrow: 'Служба личного консьержа',
      modalTitle: 'Спланируйте ваше пребывание',
      confirmedTitle: 'Бронирование подтверждено',
      closeAria: 'Закрыть окно бронирования',
      step1: '1. Даты проживания и люкс',
      step2: '2. Персональные привилегии',
      step3: '3. Данные гостя',
      checkIn: 'Заезд',
      checkOut: 'Выезд',
      selectedSuite: 'Выбранный люкс',
      selectSuiteAria: 'Выбрать люкс',
      guestsLabelPrefix: 'Гости',
      maxShort: 'Макс.',
      guestsAria: 'Количество гостей в брони',
      fullNameLabel: 'Имя и фамилия *',
      fullNamePlaceholder: 'Елена Ростова',
      emailLabel: 'Электронная почта *',
      emailPlaceholder: 'elena@private-office.ch',
      phoneLabel: 'Контактный телефон *',
      phonePlaceholder: '+41 44 500 12 34',
      arrivalLabel: 'Время прибытия',
      arrivalAria: 'Время прибытия',
      specialRequestsLabel: 'Особые пожелания и предпочтения',
      specialRequestsPlaceholder:
        'Жёсткость подушек, приватный слот в термы, охлаждённый Krug к заезду...',
      arrivalOptions: [
        '15:00 · Стандартный заезд в резиденцию',
        '17:00 · Закатный приём',
        '19:00 · Вечерняя встреча с консьержем',
        '21:00 · Позднее приватное заселение',
        'Частный трансфер · Координация с водителем',
      ],
      pricingUnits: {
        perStay: 'за визит',
        perNight: 'за ночь',
        perGuest: 'за гостя',
      },
      summaryNightRateSeparator: '/ночь',
      conciergeTaxLabel: 'Консьерж-сервис и городской налог (12%)',
      estimatedTotalLabel: 'Итоговая стоимость',
      confirmReservation: 'Подтвердить бронь',
      guaranteeNote: 'Без предоплаты сегодня · Бесплатная отмена за 48 часов',
      errors: {
        checkIn: 'Пожалуйста, выберите дату заезда.',
        checkOut: 'Дата выезда должна быть минимум на 1 ночь позже заезда.',
        maxGuests: '{suite} вмещает до {max} гостей.',
        guestName: 'Пожалуйста, укажите имя и фамилию.',
        guestEmail: 'Пожалуйста, введите корректный адрес почты.',
        guestPhone: 'Пожалуйста, укажите действующий номер телефона.',
      },
      confirmation: {
        referencePrefix: 'Номер брони',
        awaitArrivalPrefix: 'Мы ждём вашего визита,',
        dispatchedPrefix:
          'Ваш персональный батлер подготовил досье и направил подтверждённый маршрут на',
        dispatchedSuffix: '.',
        residenceLabel: 'Резиденция',
        occupancyLabel: 'Размещение',
        checkInLabel: 'Заезд',
        checkOutLabel: 'Выезд',
        includedEnhancements: 'Выбранные привилегии',
        guaranteedTotal: 'Гарантированная сумма',
        modifyPreferences: 'Изменить параметры',
        returnToHotel: 'Вернуться в HOTEL +',
      },
      addons: {
        'private-cabana': {
          name: 'Приватная кабана у панорамного бассейна',
          category: 'Привилегия у воды',
          description:
            'Аренда тёплой кабаны на весь день с видом на город и охлаждённым Dom Pérignon Vintage.',
          detail: 'Включает 1 бутылку винтажного шампанского и фруктовое плато',
        },
        'obsidian-ritual': {
          name: '90-мин. термальный ритуал Obsidian',
          category: 'Термальный спа',
          description:
            'Массаж горячими базальтовыми камнями и закрытый доступ в купель хиноки после закрытия.',
          detail: '90 минут · Приватный термальный сьют включён',
        },
        'michelin-tasting': {
          name: 'Дегустационный сет Atelier Aurelia',
          category: 'Гастрономия Мишлен',
          description:
            'Вечерний ужин из девяти перемен в ресторане с двумя звёздами Мишлен и винным пейрингом.',
          detail: 'Гарантированный стол в главном зале на 20:00',
        },
        'maybach-transfer': {
          name: 'Трансфер с водителем на Maybach S-Class',
          category: 'Частное прибытие',
          description:
            'Встреча у борта или терминала, холодный эспрессо и экспресс-регистрация прямо в номере.',
          detail: 'Индивидуальный трансфер из аэропорта или вертолётной площадки',
        },
      },
    },
    footer: {
      brandDescription:
        'Архитектурная тишина и безупречное гостеприимство. Закрытый пятизвёздочный отель из чёрного камня с термальными источниками и кухней Мишлен над Цюрихским озером.',
      requestPrivateResidence: 'Запросить резиденцию',
      conciergeHeading: 'Консьерж 24/7',
      sanctuaryHeading: 'Навигация',
      dispatchHeading: 'Закрытая рассылка',
      dispatchDescription:
        'Получайте приглашения на закрытые ужины с шеф-поварами и ранний доступ к бронированию пентхауса.',
      dispatchPlaceholder: 'Ваш email-адрес',
      dispatchInputAria: 'Email для закрытой рассылки',
      dispatchSubmitAria: 'Подписаться на рассылку',
      joinButton: 'Вступить',
      dispatchSuccess: 'Вы добавлены в список закрытой рассылки HOTEL +.',
      dispatchError: 'Пожалуйста, введите корректный адрес электронной почты.',
      addressLine1: '108 Obsidian Promenade',
      addressLine2: '8001 Цюрих · Финансовый и озёрный квартал',
      checkInTime: '15:00 Заезд · 12:00 Поздний выезд',
      copyrightSuffix: 'HOTEL + Sanctuary Holdings. Все права защищены.',
    },
    grammar: {
      formatGuests: (count: number) =>
        formatRussianPlural(count, 'гость', 'гостя', 'гостей'),
      formatNights: (count: number) =>
        formatRussianPlural(count, 'ночь', 'ночи', 'ночей'),
    },
  },
};
