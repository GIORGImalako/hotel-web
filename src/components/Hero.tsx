import { useMemo } from 'react';
import type { FormEvent } from 'react';
import { ArrowDownRight, Calendar, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import type { HeroAvailabilityState } from '../types/hotel';
import { addDaysToIsoDate, TODAY_ISO } from '../utils/booking';
import { LuxuryImage } from './LuxuryImage';
import { LuxurySelect } from './LuxurySelect';
import type { LuxurySelectOption } from './LuxurySelect';

interface HeroProps {
  readonly availability: HeroAvailabilityState;
  readonly onAvailabilityChange: (nextState: HeroAvailabilityState) => void;
  readonly onCheckAvailability: (nextState: HeroAvailabilityState) => void;
}

const GUEST_COUNTS: readonly number[] = [1, 2, 3, 4, 5, 6];

export function Hero({
  availability,
  onAvailabilityChange,
  onCheckAvailability,
}: HeroProps) {
  const { dictionary, heroImageUrl, heroFallbackGradient } = useLanguage();

  const guestOptions = useMemo<readonly LuxurySelectOption[]>(
    () =>
      GUEST_COUNTS.map((count) => ({
        value: String(count),
        label: dictionary.grammar.formatGuests(count),
      })),
    [dictionary]
  );

  const handleCheckInChange = (nextCheckIn: string): void => {
    const nextCheckOut =
      nextCheckIn >= availability.checkOut
        ? addDaysToIsoDate(nextCheckIn, 1)
        : availability.checkOut;

    onAvailabilityChange({
      ...availability,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    });
  };

  const handleCheckOutChange = (nextCheckOut: string): void => {
    onAvailabilityChange({
      ...availability,
      checkOut: nextCheckOut,
    });
  };

  const handleGuestsChange = (nextGuests: number): void => {
    onAvailabilityChange({
      ...availability,
      guests: nextGuests,
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const safeCheckOut =
      availability.checkOut > availability.checkIn
        ? availability.checkOut
        : addDaysToIsoDate(availability.checkIn, 1);

    onCheckAvailability({
      checkIn: availability.checkIn,
      checkOut: safeCheckOut,
      guests: availability.guests,
    });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-obsidian pb-10 pt-28 sm:pb-14 lg:pb-16"
    >
      {/* Background Architectural Media */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <LuxuryImage
          src={heroImageUrl}
          alt={dictionary.hero.imageAlt}
          fallbackGradient={heroFallbackGradient}
          loading="eager"
          className="h-full w-full"
          imgClassName="hero-bg-zoom opacity-75"
        />
        <div className="hero-scrim absolute inset-0" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#0A0A0C]/75 px-4 py-1.5 backdrop-blur-md">
            <span className="ambient-glow h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
            <span
              data-i18n="hero.badge"
              className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E5C158]"
            >
              {dictionary.hero.badge}
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-photo-ink drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
            <span data-i18n="hero.headlinePrimary">
              {dictionary.hero.headlinePrimary}
            </span>{' '}
            <span
              data-i18n="hero.headlineAccent"
              className="block italic text-[#E5C158]"
            >
              {dictionary.hero.headlineAccent}
            </span>
          </h1>

          <p
            data-i18n="hero.subtitle"
            className="mt-6 max-w-xl text-base font-light leading-relaxed text-photo-muted drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)] sm:text-lg"
          >
            {dictionary.hero.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-photo-ink/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)]">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 font-medium text-[#F0D57D] transition-colors hover:text-photo-ink"
            >
              <span data-i18n="hero.discoverPhilosophy">
                {dictionary.hero.discoverPhilosophy}
              </span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <span className="hidden h-3 w-px bg-[#D4AF37]/50 sm:inline-block" />
            <a
              href="#suites"
              data-i18n="hero.exploreSuites"
              className="font-medium text-photo-ink/90 transition-colors hover:text-[#F0D57D]"
            >
              {dictionary.hero.exploreSuites}
            </a>
          </div>
        </div>

        {/* Quick-Check Availability Bar */}
        <form
          onSubmit={handleSubmit}
          aria-label={dictionary.hero.quickCheckAria}
          data-i18n-aria="hero.quickCheckAria"
          className="glass-panel mt-10 rounded-2xl p-4 shadow-obsidian sm:mt-14 sm:p-5 lg:p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:gap-5">
            {/* Check-in */}
            <label className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span data-i18n="hero.checkIn">{dictionary.hero.checkIn}</span>
              </span>
              <input
                type="date"
                aria-label={dictionary.hero.checkInAria}
                data-i18n-aria="hero.checkInAria"
                min={TODAY_ISO}
                value={availability.checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-gold/25 bg-obsidian/80 px-4 text-sm text-ivory transition-colors focus:border-champagne focus:outline-none"
              />
            </label>

            {/* Check-out */}
            <label className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span data-i18n="hero.checkOut">{dictionary.hero.checkOut}</span>
              </span>
              <input
                type="date"
                aria-label={dictionary.hero.checkOutAria}
                data-i18n-aria="hero.checkOutAria"
                min={addDaysToIsoDate(availability.checkIn, 1)}
                value={availability.checkOut}
                onChange={(e) => handleCheckOutChange(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-gold/25 bg-obsidian/80 px-4 text-sm text-ivory transition-colors focus:border-champagne focus:outline-none"
              />
            </label>

            {/* Guests */}
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
                <Users className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span data-i18n="hero.guests">{dictionary.hero.guests}</span>
              </span>
              <LuxurySelect
                ariaLabel={dictionary.hero.guestsAria}
                dataI18nAria="hero.guestsAria"
                value={String(availability.guests)}
                options={guestOptions}
                onChange={(nextValue) => handleGuestsChange(Number(nextValue))}
                buttonClassName="h-12"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              data-i18n="hero.checkAvailability"
              className="metallic-gold-btn h-12 w-full rounded-xl px-5 text-xs uppercase tracking-[0.18em]"
            >
              {dictionary.hero.checkAvailability}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
