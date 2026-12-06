import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Dumbbell,
  Flame,
  Sparkles,
  Waves,
  X,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { AmenityId } from '../types/hotel';
import { LuxuryImage } from './LuxuryImage';

interface WellnessShowcaseProps {
  readonly onReserveWithAddon: (addonId: string) => void;
}

const AMENITY_ICONS: Record<AmenityId, typeof Waves> = {
  'infinity-pool': Waves,
  'hot-springs': Flame,
  'fitness-sanctuary': Dumbbell,
};

export function WellnessShowcase({ onReserveWithAddon }: WellnessShowcaseProps) {
  const { dictionary, amenities } = useLanguage();
  const [activeId, setActiveId] = useState<AmenityId>('infinity-pool');
  const [expandedAmenityId, setExpandedAmenityId] = useState<AmenityId | null>(
    null
  );
  const sectionReveal = useScrollReveal<HTMLDivElement>();

  const activeAmenity =
    amenities.find((item) => item.id === activeId) ?? amenities[0];
  const expandedAmenity = expandedAmenityId
    ? amenities.find((item) => item.id === expandedAmenityId) ?? null
    : null;

  useEffect(() => {
    if (!expandedAmenityId) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setExpandedAmenityId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [expandedAmenityId]);

  const handleBookExperience = (addonId: string): void => {
    setExpandedAmenityId(null);
    onReserveWithAddon(addonId);
  };

  return (
    <section
      id="amenities"
      className="relative border-t border-gold/15 bg-charcoal/40 py-24 sm:py-32"
    >
      <div
        ref={sectionReveal.ref}
        className={`reveal-base mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          sectionReveal.isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p
              data-i18n="wellness.eyebrow"
              className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold"
            >
              {dictionary.wellness.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              <span data-i18n="wellness.titlePrimary">
                {dictionary.wellness.titlePrimary}
              </span>{' '}
              <span
                data-i18n="wellness.titleAccent"
                className="italic metallic-gold-text"
              >
                {dictionary.wellness.titleAccent}
              </span>
            </h2>
          </div>
          <p
            data-i18n="wellness.subtitle"
            className="max-w-md text-sm font-light leading-relaxed text-muted"
          >
            {dictionary.wellness.subtitle}
          </p>
        </div>

        {/* Interactive Facility Tabs */}
        <div
          role="tablist"
          aria-label={dictionary.wellness.tablistAria}
          data-i18n-aria="wellness.tablistAria"
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {amenities.map((amenity) => {
            const isActive = amenity.id === activeAmenity.id;
            const Icon = AMENITY_ICONS[amenity.id];

            return (
              <button
                key={amenity.id}
                type="button"
                role="tab"
                id={`tab-${amenity.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${amenity.id}`}
                onClick={() => setActiveId(amenity.id)}
                className={`group flex items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-champagne/70 bg-charcoal shadow-gold'
                    : 'border-gold/15 bg-obsidian/70 hover:border-gold/40 hover:bg-charcoal/70'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isActive
                        ? 'border-champagne bg-gold/15 text-champagne'
                        : 'border-gold/20 bg-obsidian text-muted group-hover:text-gold'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p
                      data-i18n={`wellness.items.${amenity.id}.tabLabel`}
                      className={`font-serif text-base font-medium leading-snug transition-colors ${
                        isActive ? 'text-ivory' : 'text-ivory/80 group-hover:text-ivory'
                      }`}
                    >
                      {amenity.tabLabel}
                    </p>
                    <p
                      data-i18n={`wellness.items.${amenity.id}.temperatureOrStat`}
                      className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {amenity.temperatureOrStat}
                    </p>
                  </div>
                </div>
                <span
                  className={`h-2 w-2 shrink-0 rounded-full transition-opacity ${
                    isActive ? 'bg-champagne opacity-100' : 'bg-gold/30 opacity-40'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Facility Showcase Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeAmenity.id}`}
          aria-labelledby={`tab-${activeAmenity.id}`}
          className="luxury-card mt-8 overflow-hidden rounded-3xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Stage */}
            <div className="relative min-h-[300px] sm:min-h-[380px] lg:col-span-6 lg:min-h-[500px]">
              <LuxuryImage
                key={activeAmenity.id}
                src={activeAmenity.imageUrl}
                alt={activeAmenity.imageAlt}
                fallbackGradient={activeAmenity.fallbackGradient}
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-obsidian/35" />

              <div className="glass-panel absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 sm:bottom-6 sm:left-6 sm:right-6">
                <div>
                  <p
                    data-i18n={`wellness.items.${activeAmenity.id}.badge`}
                    className="text-[10px] uppercase tracking-[0.2em] text-champagne"
                  >
                    {activeAmenity.badge}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ivory/90">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                    <span data-i18n={`wellness.items.${activeAmenity.id}.hours`}>
                      {activeAmenity.hours}
                    </span>
                  </p>
                </div>
                <span
                  data-i18n={`wellness.items.${activeAmenity.id}.temperatureOrStat`}
                  className="rounded-full border border-gold/40 bg-obsidian/85 px-3 py-1 font-serif text-sm text-champagne"
                >
                  {activeAmenity.temperatureOrStat}
                </span>
              </div>
            </div>

            {/* Content & Controls */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <span
                  data-i18n="wellness.residentPrivilege"
                  className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold"
                >
                  {dictionary.wellness.residentPrivilege}
                </span>
                <h3
                  data-i18n={`wellness.items.${activeAmenity.id}.title`}
                  className="mt-2 font-serif text-2xl font-medium text-ivory sm:text-3xl"
                >
                  {activeAmenity.title}
                </h3>
                <p
                  data-i18n={`wellness.items.${activeAmenity.id}.subtitle`}
                  className="mt-2 font-serif text-sm italic text-champagne"
                >
                  {activeAmenity.subtitle}
                </p>
                <p
                  data-i18n={`wellness.items.${activeAmenity.id}.shortDescription`}
                  className="mt-5 text-sm font-light leading-relaxed text-muted sm:text-base"
                >
                  {activeAmenity.shortDescription}
                </p>

                {/* Metrics Grid */}
                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {activeAmenity.metrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-gold/20 bg-obsidian/75 px-3 py-3"
                    >
                      <p
                        data-i18n={`wellness.items.${activeAmenity.id}.metrics.${idx}.label`}
                        className="text-[10px] uppercase tracking-[0.16em] text-muted"
                      >
                        {metric.label}
                      </p>
                      <p
                        data-i18n={`wellness.items.${activeAmenity.id}.metrics.${idx}.value`}
                        className="mt-1 font-serif text-sm font-medium text-ivory"
                      >
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="mt-7 space-y-2.5">
                  {activeAmenity.highlights.map((highlight, idx) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm font-light text-ivory/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span
                        data-i18n={`wellness.items.${activeAmenity.id}.highlights.${idx}`}
                      >
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Row */}
              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-gold/15 pt-7">
                <button
                  type="button"
                  onClick={() => setExpandedAmenityId(activeAmenity.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-obsidian/90 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-all hover:border-champagne hover:bg-gold/10"
                >
                  <span data-i18n="wellness.expandDetails">
                    {dictionary.wellness.expandDetails}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleBookExperience(activeAmenity.recommendedAddonId)}
                  className="metallic-gold-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs uppercase tracking-[0.18em]"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span data-i18n="wellness.reserveWithStay">
                    {dictionary.wellness.reserveWithStay}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Sanctuary Detail Modal */}
      {expandedAmenity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="amenity-detail-title"
          className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          onClick={() => setExpandedAmenityId(null)}
        >
          <div
            className="modal-animate-in luxury-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/35 bg-charcoal shadow-obsidian"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64">
              <LuxuryImage
                src={expandedAmenity.imageUrl}
                alt={expandedAmenity.imageAlt}
                fallbackGradient={expandedAmenity.fallbackGradient}
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/90 via-[#0A0A0C]/40 to-transparent" />
              <button
                type="button"
                aria-label={dictionary.wellness.closeDetailsAria}
                data-i18n-aria="wellness.closeDetailsAria"
                onClick={() => setExpandedAmenityId(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0A0A0C]/80 text-photo-ink transition-colors hover:border-[#E5C158] hover:text-[#E5C158]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <p
                  data-i18n={`wellness.items.${expandedAmenity.id}.badge`}
                  className="text-[11px] uppercase tracking-[0.22em] text-[#E5C158]"
                >
                  {expandedAmenity.badge}
                </p>
                <h3
                  id="amenity-detail-title"
                  data-i18n={`wellness.items.${expandedAmenity.id}.title`}
                  className="mt-1 font-serif text-2xl font-medium text-photo-ink sm:text-3xl"
                >
                  {expandedAmenity.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p
                data-i18n={`wellness.items.${expandedAmenity.id}.fullDescription`}
                className="text-sm font-light leading-relaxed text-ivory/90 sm:text-base"
              >
                {expandedAmenity.fullDescription}
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {expandedAmenity.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-gold/25 bg-obsidian/80 p-3.5"
                  >
                    <p
                      data-i18n={`wellness.items.${expandedAmenity.id}.metrics.${idx}.label`}
                      className="text-[10px] uppercase tracking-[0.16em] text-muted"
                    >
                      {metric.label}
                    </p>
                    <p
                      data-i18n={`wellness.items.${expandedAmenity.id}.metrics.${idx}.value`}
                      className="mt-1 font-serif text-sm font-medium text-champagne"
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-gold/25 bg-obsidian/70 p-5">
                <p
                  data-i18n="wellness.curatorRitualNote"
                  className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold"
                >
                  {dictionary.wellness.curatorRitualNote}
                </p>
                <p
                  data-i18n={`wellness.items.${expandedAmenity.id}.ritualNote`}
                  className="mt-2 text-sm font-light leading-relaxed text-muted"
                >
                  {expandedAmenity.ritualNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/15 pt-4">
                <span className="text-xs uppercase tracking-[0.18em] text-muted">
                  <span data-i18n="wellness.hoursPrefix">
                    {dictionary.wellness.hoursPrefix}
                  </span>{' '}
                  <span data-i18n={`wellness.items.${expandedAmenity.id}.hours`}>
                    {expandedAmenity.hours}
                  </span>
                </span>
                <button
                  type="button"
                  data-i18n="wellness.addToStay"
                  onClick={() => handleBookExperience(expandedAmenity.recommendedAddonId)}
                  className="metallic-gold-btn rounded-full px-6 py-3 text-xs uppercase tracking-[0.18em]"
                >
                  {dictionary.wellness.addToStay}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
