import { useMemo, useState } from 'react';
import { ArrowRight, BedDouble, Check, Eye, Maximize2, Users } from 'lucide-react';
import { SUITES } from '../data/hotelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Suite, SuiteCategory } from '../types/hotel';
import { formatCurrency } from '../utils/booking';
import { LuxuryImage } from './LuxuryImage';

interface SuitesProps {
  readonly onSelectSuite: (suiteId: string) => void;
}

interface FilterOption {
  readonly id: SuiteCategory;
  readonly label: string;
}

const SUITE_FILTERS: readonly FilterOption[] = [
  { id: 'all', label: 'All Residences' },
  { id: 'skyline', label: 'Skyline Views' },
  { id: 'thermal', label: 'Thermal Access' },
  { id: 'penthouse', label: 'Penthouse' },
];

export function Suites({ onSelectSuite }: SuitesProps) {
  const [selectedCategory, setSelectedCategory] = useState<SuiteCategory>('all');
  const sectionReveal = useScrollReveal<HTMLDivElement>();

  const filteredSuites = useMemo<readonly Suite[]>(() => {
    if (selectedCategory === 'all') {
      return SUITES;
    }
    return SUITES.filter((suite) => suite.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="suites"
      className="relative border-t border-gold/15 bg-obsidian py-24 sm:py-32"
    >
      <div
        ref={sectionReveal.ref}
        className={`reveal-base mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          sectionReveal.isVisible ? 'reveal-visible' : ''
        }`}
      >
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Private Residences &amp; Suites
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium text-ivory sm:text-5xl">
              Sculpted For{' '}
              <span className="italic metallic-gold-text">Quiet Dominion</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter suites by residence style"
            className="flex flex-wrap gap-2"
          >
            {SUITE_FILTERS.map((filter) => {
              const isActive = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(filter.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? 'border-champagne bg-gold/15 text-champagne shadow-gold'
                      : 'border-gold/20 bg-charcoal/70 text-muted hover:border-gold/45 hover:text-ivory'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Suites Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredSuites.map((suite) => (
            <article
              key={suite.id}
              className="luxury-card group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Image Header */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <LuxuryImage
                  src={suite.imageUrl}
                  alt={suite.imageAlt}
                  fallbackGradient={suite.fallbackGradient}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-obsidian/20 to-transparent" />

                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="glass-panel rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory">
                    {suite.floor}
                  </span>
                </div>

                <div className="glass-panel absolute bottom-4 right-5 rounded-xl px-4 py-2 text-right">
                  <p className="font-serif text-xl font-semibold metallic-gold-text">
                    {formatCurrency(suite.pricePerNight)}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    per night
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ivory sm:text-3xl">
                    {suite.name}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-muted">
                    {suite.tagline}
                  </p>

                  {/* Spec Strip */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-y border-gold/15 py-4 sm:grid-cols-4">
                    <div className="flex items-center gap-2 text-xs text-ivory/90">
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span>
                        {suite.sizeSqm} m² ({suite.sizeSqft} ft²)
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-ivory/90">
                      <Users className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span>Up to {suite.maxGuests} Guests</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-ivory/90">
                      <BedDouble className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span>{suite.bedType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-ivory/90">
                      <Eye className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span className="truncate" title={suite.view}>
                        {suite.view}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2">
                    {suite.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm font-light text-ivory/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Privilege Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {suite.amenities.map((privilege) => (
                      <span
                        key={privilege}
                        className="rounded-full border border-gold/20 bg-obsidian/70 px-3 py-1 text-[11px] text-muted"
                      >
                        {privilege}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-8 flex items-center justify-between border-t border-gold/15 pt-6">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Complimentary Breakfast &amp; Thermal Access
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSuite(suite.id)}
                    className="group/btn inline-flex items-center gap-2 rounded-full border border-gold/55 bg-obsidian px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-all duration-300 hover:border-champagne hover:bg-gold hover:text-obsidian"
                  >
                    <span>Reserve Suite</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
