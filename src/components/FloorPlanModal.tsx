import { useEffect } from 'react';
import { Check, Compass, Maximize2, Sparkles, Users, X } from 'lucide-react';
import { useCurrency } from '../hooks/useCurrency';
import { useLanguage } from '../hooks/useLanguage';
import type { Suite } from '../types/hotel';
import type { TranslationDictionary } from '../types/i18n';

interface FloorPlanModalProps {
  readonly suite: Suite;
  readonly onSelectSuite: (suiteId: string) => void;
  readonly onClose: () => void;
}

function SuiteArchitecturalSvg({
  suiteId,
  rooms,
  dimensionsLabel,
}: {
  readonly suiteId: string;
  readonly rooms: TranslationDictionary['floorPlanModal']['rooms'];
  readonly dimensionsLabel: string;
}) {
  const gold = '#D4AF37';
  const goldSoft = 'rgba(212, 175, 55, 0.35)';
  const goldGrid = 'rgba(212, 175, 55, 0.08)';
  const roomFill = 'rgba(212, 175, 55, 0.04)';

  return (
    <svg
      viewBox="0 0 640 380"
      role="img"
      aria-label={`${suiteId} architectural floor plan`}
      className="h-auto w-full rounded-2xl border border-[#D4AF37]/35 bg-[#0A0A0C]"
    >
      <defs>
        <pattern
          id="blueprint-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke={goldGrid}
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Architectural Grid Canvas */}
      <rect width="640" height="380" fill="url(#blueprint-grid)" />

      {/* Outer Dimension Callout */}
      <line x1="50" y1="30" x2="590" y2="30" stroke={goldSoft} strokeWidth="1" />
      <line x1="50" y1="24" x2="50" y2="36" stroke={gold} strokeWidth="1.5" />
      <line x1="590" y1="24" x2="590" y2="36" stroke={gold} strokeWidth="1.5" />
      <rect x="260" y="18" width="120" height="22" rx="4" fill="#0A0A0C" />
      <text
        x="320"
        y="33"
        textAnchor="middle"
        fill="#E5C158"
        fontSize="11"
        fontFamily="serif"
        letterSpacing="1.5"
      >
        {dimensionsLabel}
      </text>

      {suiteId === 'nocturne-courtyard' && (
        <g>
          {/* Outer Shell */}
          <rect x="60" y="56" width="520" height="278" fill={roomFill} stroke={gold} strokeWidth="2.5" />
          {/* Foyer */}
          <rect x="60" y="56" width="115" height="120" fill="none" stroke={gold} strokeWidth="1.5" />
          {/* Spa Bath */}
          <rect x="60" y="176" width="150" height="158" fill="none" stroke={gold} strokeWidth="1.5" />
          {/* Soaking Tub */}
          <rect x="82" y="242" width="106" height="58" rx="22" fill="none" stroke={goldSoft} strokeWidth="1.5" />
          <ellipse cx="135" cy="271" rx="34" ry="16" fill="none" stroke={gold} strokeWidth="1" />
          {/* Master Bedroom */}
          <rect x="175" y="56" width="275" height="278" fill="none" stroke={gold} strokeWidth="1.5" />
          {/* King Bed Vector */}
          <rect x="242" y="102" width="136" height="118" rx="4" fill="none" stroke={gold} strokeWidth="1.4" />
          <rect x="252" y="110" width="54" height="28" rx="4" fill="none" stroke={goldSoft} strokeWidth="1.2" />
          <rect x="314" y="110" width="54" height="28" rx="4" fill="none" stroke={goldSoft} strokeWidth="1.2" />
          {/* Atrium Balcony */}
          <rect x="450" y="56" width="130" height="278" fill="none" stroke={gold} strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Door Arc */}
          <path d="M 175 135 A 28 28 0 0 1 203 163" fill="none" stroke={goldSoft} strokeWidth="1" />
          <line x1="175" y1="135" x2="175" y2="163" stroke={gold} strokeWidth="1.5" />

          <text x="118" y="118" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.foyerGallery}</text>
          <text x="135" y="218" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.spaBath}</text>
          <text x="310" y="264" textAnchor="middle" fill="#E5C158" fontSize="13" fontFamily="serif">{rooms.masterBedroom}</text>
          <text x="515" y="198" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.balconyTerrace}</text>
        </g>
      )}

      {suiteId === 'sovereign-skyline' && (
        <g>
          {/* Corner Panoramic Frame */}
          <rect x="56" y="56" width="528" height="280" fill={roomFill} stroke={gold} strokeWidth="2.5" />
          {/* Living Salon */}
          <rect x="56" y="56" width="234" height="210" fill="none" stroke={gold} strokeWidth="1.5" />
          {/* L-Sofa Vector */}
          <path d="M 88 106 H 215 V 134 H 116 V 202 H 88 Z" fill="none" stroke={goldSoft} strokeWidth="1.4" />
          <circle cx="168" cy="174" r="18" fill="none" stroke={gold} strokeWidth="1.2" />
          {/* Master Bedroom */}
          <rect x="290" y="56" width="194" height="190" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="328" y="88" width="118" height="106" rx="4" fill="none" stroke={gold} strokeWidth="1.4" />
          <rect x="336" y="96" width="46" height="24" rx="3" fill="none" stroke={goldSoft} strokeWidth="1.2" />
          <rect x="392" y="96" width="46" height="24" rx="3" fill="none" stroke={goldSoft} strokeWidth="1.2" />
          {/* Spa Bath */}
          <rect x="290" y="246" width="194" height="90" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="325" y="266" width="124" height="46" rx="18" fill="none" stroke={goldSoft} strokeWidth="1.3" />
          {/* Skyline Terrace */}
          <rect x="484" y="56" width="100" height="280" fill="none" stroke={gold} strokeWidth="1.5" strokeDasharray="6 4" />
          <rect x="56" y="266" width="234" height="70" fill="none" stroke={gold} strokeWidth="1.5" />

          <text x="173" y="236" textAnchor="middle" fill="#E5C158" fontSize="13" fontFamily="serif">{rooms.privateSalon}</text>
          <text x="173" y="305" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.foyerGallery}</text>
          <text x="387" y="222" textAnchor="middle" fill="#E5C158" fontSize="13" fontFamily="serif">{rooms.masterBedroom}</text>
          <text x="387" y="294" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.spaBath}</text>
          <text x="534" y="198" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.balconyTerrace}</text>
        </g>
      )}

      {suiteId === 'imperial-thermal' && (
        <g>
          <rect x="54" y="56" width="532" height="282" fill={roomFill} stroke={gold} strokeWidth="2.5" />
          {/* Left Master Bedroom */}
          <rect x="54" y="56" width="192" height="170" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="95" y="84" width="110" height="96" rx="4" fill="none" stroke={gold} strokeWidth="1.4" />
          {/* Central Salon */}
          <rect x="246" y="56" width="166" height="170" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="276" y="96" width="106" height="44" rx="6" fill="none" stroke={goldSoft} strokeWidth="1.3" />
          {/* Right Sauna & Spa Bath */}
          <rect x="412" y="56" width="174" height="86" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="412" y="142" width="174" height="84" fill="none" stroke={gold} strokeWidth="1.5" />
          {/* Thermal Loggia & 40C Pool */}
          <rect x="54" y="226" width="532" height="112" fill="none" stroke={gold} strokeWidth="1.6" strokeDasharray="6 4" />
          <rect x="190" y="246" width="260" height="72" rx="20" fill="rgba(212,175,55,0.08)" stroke={gold} strokeWidth="1.8" />
          <rect x="206" y="256" width="228" height="52" rx="14" fill="none" stroke={goldSoft} strokeWidth="1" />

          <text x="150" y="205" textAnchor="middle" fill="#E5C158" fontSize="12" fontFamily="serif">{rooms.masterBedroom}</text>
          <text x="329" y="185" textAnchor="middle" fill="#F5F5F0" fontSize="12">{rooms.privateSalon}</text>
          <text x="499" y="104" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.privateSauna}</text>
          <text x="499" y="188" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.spaBath}</text>
          <text x="320" y="287" textAnchor="middle" fill="#E5C158" fontSize="13" fontFamily="serif">{rooms.thermalLoggia}</text>
        </g>
      )}

      {suiteId === 'obsidian-penthouse' && (
        <g>
          <rect x="50" y="54" width="540" height="286" fill={roomFill} stroke={gold} strokeWidth="2.5" />
          {/* Private Foyer (50..185, 54..180) */}
          <rect x="50" y="54" width="135" height="126" fill="none" stroke={gold} strokeWidth="1.5" />
          {/* Dining Salon (185..345, 54..180) */}
          <rect x="185" y="54" width="160" height="126" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="218" y="84" width="94" height="48" rx="6" fill="none" stroke={gold} strokeWidth="1.3" />
          {/* Grand Living Salon (345..480, 54..180) */}
          <rect x="345" y="54" width="135" height="126" fill="none" stroke={gold} strokeWidth="1.5" />
          <circle cx="412" cy="108" r="22" fill="none" stroke={goldSoft} strokeWidth="1.3" />
          {/* Master Suite (50..240, 180..340) */}
          <rect x="50" y="180" width="190" height="160" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="85" y="202" width="120" height="92" rx="4" fill="none" stroke={gold} strokeWidth="1.4" />
          {/* Marble Spa Bath (240..480, 180..340) */}
          <rect x="240" y="180" width="240" height="160" fill="none" stroke={gold} strokeWidth="1.5" />
          <rect x="280" y="216" width="160" height="62" rx="22" fill="none" stroke={goldSoft} strokeWidth="1.4" />
          {/* Rooftop Fire Deck (480..590, 54..340) */}
          <rect x="480" y="54" width="110" height="286" fill="rgba(212,175,55,0.06)" stroke={gold} strokeWidth="1.6" strokeDasharray="6 4" />
          <circle cx="535" cy="196" r="26" fill="none" stroke={gold} strokeWidth="1.4" />

          <text x="118" y="121" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.foyerGallery}</text>
          <text x="265" y="160" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.diningSalon}</text>
          <text x="412" y="160" textAnchor="middle" fill="#E5C158" fontSize="12" fontFamily="serif">{rooms.privateSalon}</text>
          <text x="145" y="320" textAnchor="middle" fill="#E5C158" fontSize="12" fontFamily="serif">{rooms.masterBedroom}</text>
          <text x="360" y="314" textAnchor="middle" fill="#F5F5F0" fontSize="11">{rooms.spaBath}</text>
          <text x="535" y="140" textAnchor="middle" fill="#E5C158" fontSize="11">{rooms.rooftopDeck}</text>
        </g>
      )}

      {/* Compass Rose Mark */}
      <g transform="translate(88, 355)">
        <circle cx="0" cy="0" r="11" fill="none" stroke={goldSoft} strokeWidth="1" />
        <path d="M 0 -9 L 3 0 L 0 9 L -3 0 Z" fill={gold} opacity="0.75" />
        <text x="20" y="4" fill="#9E9EA8" fontSize="10" letterSpacing="1.5">
          N · HOTEL + ARCHITECTURAL ARCHIVE
        </text>
      </g>
    </svg>
  );
}

export function FloorPlanModal({
  suite,
  onSelectSuite,
  onClose,
}: FloorPlanModalProps) {
  const { dictionary } = useLanguage();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleReserve = (): void => {
    onClose();
    onSelectSuite(suite.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="floor-plan-title"
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-animate-in luxury-scrollbar relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-gold/35 bg-charcoal shadow-obsidian"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-gold/20 bg-charcoal/95 px-6 py-5 backdrop-blur-lg sm:px-8">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dictionary.floorPlanModal.eyebrow}</span>
            </p>
            <h2
              id="floor-plan-title"
              className="mt-1 font-serif text-xl font-medium text-ivory sm:text-2xl"
            >
              {suite.name}
            </h2>
          </div>

          <button
            type="button"
            aria-label={dictionary.floorPlanModal.closeAria}
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-obsidian/80 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Blueprint & Specs */}
        <div className="space-y-7 p-6 sm:p-8">
          <div>
            <SuiteArchitecturalSvg
              suiteId={suite.id}
              rooms={dictionary.floorPlanModal.rooms}
              dimensionsLabel={`${suite.floorPlanDimensions} · ${suite.sizeSqm} ${dictionary.suites.sqmUnit}`}
            />
            <p className="mt-2.5 text-right text-[10px] uppercase tracking-[0.18em] text-muted">
              {dictionary.floorPlanModal.architecturalScaleNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Spatial Proportions */}
            <div className="rounded-2xl border border-gold/25 bg-obsidian/80 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                {dictionary.floorPlanModal.dimensionsTitle}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {dictionary.compareModal.area}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-medium text-ivory">
                    <Maximize2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {suite.sizeSqm} {dictionary.suites.sqmUnit} ({suite.sizeSqft}{' '}
                      {dictionary.suites.sqftUnit})
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {dictionary.floorPlanModal.ceilingLabel}
                  </p>
                  <p className="mt-1 font-medium text-ivory">
                    {suite.ceilingHeightMeters.toFixed(1)} m
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {dictionary.compareModal.maxGuests}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-ivory">
                    <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{dictionary.grammar.formatGuests(suite.maxGuests)}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {dictionary.compareModal.view}
                  </p>
                  <p className="mt-1 text-ivory">{suite.view}</p>
                </div>
              </div>
            </div>

            {/* In-Room Privileges */}
            <div className="rounded-2xl border border-gold/25 bg-obsidian/80 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                {dictionary.floorPlanModal.amenitiesTitle}
              </p>
              <ul className="mt-4 space-y-2">
                {suite.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-light text-ivory/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/15 pt-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                {suite.floor} · {suite.bedType}
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold metallic-gold-text">
                {formatPrice(suite.pricePerNight)}{' '}
                <span className="font-sans text-xs font-normal text-muted">
                  / {dictionary.suites.perNight}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleReserve}
              className="metallic-gold-btn inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.18em]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{dictionary.floorPlanModal.reserveButton}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
