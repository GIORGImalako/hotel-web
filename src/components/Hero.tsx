import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowDownRight, Calendar, Users } from 'lucide-react';
import { HERO_MEDIA } from '../data/hotelData';
import type { BookingInitialState } from '../types/hotel';
import { addDaysToIsoDate, TODAY_ISO } from '../utils/booking';
import { LuxuryImage } from './LuxuryImage';
import { LuxurySelect } from './LuxurySelect';
import type { LuxurySelectOption } from './LuxurySelect';

interface HeroProps {
  readonly defaultBooking: BookingInitialState;
  readonly onQuickBook: (initialState: BookingInitialState) => void;
}

const GUEST_OPTIONS: readonly LuxurySelectOption[] = [1, 2, 3, 4, 5, 6].map(
  (count) => ({
    value: String(count),
    label: `${count} ${count === 1 ? 'Guest' : 'Guests'}`,
  })
);

export function Hero({ defaultBooking, onQuickBook }: HeroProps) {
  const [checkIn, setCheckIn] = useState<string>(defaultBooking.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaultBooking.checkOut);
  const [guests, setGuests] = useState<number>(defaultBooking.guests);

  const handleCheckInChange = (nextCheckIn: string): void => {
    setCheckIn(nextCheckIn);
    if (nextCheckIn >= checkOut) {
      setCheckOut(addDaysToIsoDate(nextCheckIn, 1));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const safeCheckOut =
      checkOut > checkIn ? checkOut : addDaysToIsoDate(checkIn, 1);

    onQuickBook({
      checkIn,
      checkOut: safeCheckOut,
      guests,
      suiteId: defaultBooking.suiteId,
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
          src={HERO_MEDIA.imageUrl}
          alt={HERO_MEDIA.imageAlt}
          fallbackGradient={HERO_MEDIA.fallbackGradient}
          loading="eager"
          className="h-full w-full"
          imgClassName="hero-bg-zoom opacity-70"
        />
        <div className="hero-scrim absolute inset-0" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-obsidian/70 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gold ambient-glow" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne">
              Five-Star Obsidian Sanctuary · Zurich
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            Where Quiet Power{' '}
            <span className="block italic metallic-gold-text">
              Becomes Art.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-ivory/80 sm:text-lg">
            Forty-four floors of smoked limestone, subterranean geothermal mineral
            springs, and sovereign residential suites reserved for guests who
            prize absolute discretion.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.22em] text-muted">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 text-champagne transition-colors hover:text-ivory"
            >
              <span>Discover The Philosophy</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <span className="hidden h-3 w-px bg-gold/30 sm:inline-block" />
            <a
              href="#suites"
              className="transition-colors hover:text-champagne"
            >
              Explore Suites
            </a>
          </div>
        </div>

        {/* Quick-Check Availability Bar */}
        <form
          onSubmit={handleSubmit}
          aria-label="Quick availability search"
          className="glass-panel mt-10 rounded-2xl p-4 shadow-obsidian sm:mt-14 sm:p-5 lg:p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:gap-5">
            {/* Check-in */}
            <label className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-champagne">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Check-in
              </span>
              <input
                type="date"
                aria-label="Check-in date"
                min={TODAY_ISO}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-gold/25 bg-obsidian/80 px-4 text-sm text-ivory transition-colors focus:border-champagne focus:outline-none"
              />
            </label>

            {/* Check-out */}
            <label className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-champagne">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Check-out
              </span>
              <input
                type="date"
                aria-label="Check-out date"
                min={addDaysToIsoDate(checkIn, 1)}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-gold/25 bg-obsidian/80 px-4 text-sm text-ivory transition-colors focus:border-champagne focus:outline-none"
              />
            </label>

            {/* Guests */}
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-champagne">
                <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Guests
              </span>
              <LuxurySelect
                ariaLabel="Number of guests"
                value={String(guests)}
                options={GUEST_OPTIONS}
                onChange={(nextValue) => setGuests(Number(nextValue))}
                buttonClassName="h-12"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="metallic-gold-btn h-12 w-full rounded-xl px-6 text-xs uppercase tracking-[0.2em]"
            >
              Check Availability
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
