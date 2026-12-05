import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { ADDONS, SUITES } from '../data/hotelData';
import type {
  Addon,
  BookingConfirmation,
  BookingFormData,
  BookingInitialState,
  BookingValidationErrors,
} from '../types/hotel';
import {
  addDaysToIsoDate,
  calculateBookingTotals,
  calculateNights,
  computeAddonLineTotal,
  formatCurrency,
  formatPricingUnit,
  formatReadableDate,
  TODAY_ISO,
} from '../utils/booking';
import { LuxuryImage } from './LuxuryImage';
import { LuxurySelect } from './LuxurySelect';
import type { LuxurySelectOption } from './LuxurySelect';

interface BookingModalProps {
  readonly initialState: BookingInitialState;
  readonly onClose: () => void;
}

const ARRIVAL_OPTIONS: readonly LuxurySelectOption[] = [
  '15:00 · Standard Sanctuary Arrival',
  '17:00 · Sunset Reception',
  '19:00 · Evening Concierge Meet',
  '21:00 · Late Night Private Check-in',
  'Private Transfer · Coordinate via Chauffeur',
].map((label) => ({ value: label, label }));

const SUITE_OPTIONS: readonly LuxurySelectOption[] = SUITES.map((suite) => ({
  value: suite.id,
  label: `${suite.name} (${formatCurrency(suite.pricePerNight)}/night)`,
}));

const GUEST_OPTIONS: readonly LuxurySelectOption[] = [1, 2, 3, 4, 5, 6].map(
  (num) => ({
    value: String(num),
    label: `${num} ${num === 1 ? 'Guest' : 'Guests'}`,
  })
);

function buildInitialFormData(state: BookingInitialState): BookingFormData {
  return {
    checkIn: state.checkIn,
    checkOut: state.checkOut,
    guests: state.guests,
    suiteId: state.suiteId,
    selectedAddonIds: state.preselectedAddonIds
      ? [...state.preselectedAddonIds]
      : [],
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    arrivalTime: ARRIVAL_OPTIONS[0].value,
    specialRequests: '',
  };
}

function generateReferenceCode(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `HP-${randomDigits}`;
}

export function BookingModal({
  initialState,
  onClose,
}: BookingModalProps) {
  const [formData, setFormData] = useState<BookingFormData>(() =>
    buildInitialFormData(initialState)
  );
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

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

  const selectedSuite = useMemo(
    () => SUITES.find((suite) => suite.id === formData.suiteId) ?? SUITES[0],
    [formData.suiteId]
  );

  const selectedAddons = useMemo<readonly Addon[]>(
    () => ADDONS.filter((addon) => formData.selectedAddonIds.includes(addon.id)),
    [formData.selectedAddonIds]
  );

  const rawNights = calculateNights(formData.checkIn, formData.checkOut);
  const totals = useMemo(
    () =>
      calculateBookingTotals(
        selectedSuite,
        rawNights,
        formData.guests,
        selectedAddons
      ),
    [selectedSuite, rawNights, formData.guests, selectedAddons]
  );

  const handleCheckInChange = (nextCheckIn: string): void => {
    setFormData((prev) => ({
      ...prev,
      checkIn: nextCheckIn,
      checkOut:
        nextCheckIn >= prev.checkOut
          ? addDaysToIsoDate(nextCheckIn, 1)
          : prev.checkOut,
    }));
    setErrors((prev) => ({ ...prev, checkIn: undefined, checkOut: undefined }));
  };

  const toggleAddon = (addonId: string): void => {
    setFormData((prev) => {
      const exists = prev.selectedAddonIds.includes(addonId);
      return {
        ...prev,
        selectedAddonIds: exists
          ? prev.selectedAddonIds.filter((id) => id !== addonId)
          : [...prev.selectedAddonIds, addonId],
      };
    });
  };

  const validateForm = (): BookingValidationErrors => {
    const nextErrors: BookingValidationErrors = {};
    if (!formData.checkIn) {
      nextErrors.checkIn = 'Please select a check-in date.';
    }
    if (!formData.checkOut || rawNights < 1) {
      nextErrors.checkOut = 'Check-out must be at least 1 night after check-in.';
    }
    if (selectedSuite && formData.guests > selectedSuite.maxGuests) {
      nextErrors.guests = `${selectedSuite.name} accommodates up to ${selectedSuite.maxGuests} guests.`;
    }
    if (formData.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.guestEmail.trim())) {
      nextErrors.guestEmail = 'Please enter a valid email address.';
    }
    const digitsCount = formData.guestPhone.replace(/\D/g, '').length;
    if (digitsCount < 7) {
      nextErrors.guestPhone = 'Please provide a reachable phone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setConfirmation({
      referenceCode: generateReferenceCode(),
      suiteName: selectedSuite.name,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      nights: totals.nights,
      guests: formData.guests,
      suiteSubtotal: totals.suiteSubtotal,
      addonsSubtotal: totals.addonsSubtotal,
      serviceAndTax: totals.serviceAndTax,
      totalAmount: totals.totalAmount,
      selectedAddons,
      guestName: formData.guestName.trim(),
      guestEmail: formData.guestEmail.trim(),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-animate-in luxury-scrollbar relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-gold/35 bg-charcoal shadow-obsidian"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-gold/20 bg-charcoal/95 px-6 py-5 backdrop-blur-lg sm:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
              Private Concierge Desk
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-serif text-xl font-medium text-ivory sm:text-2xl"
            >
              {confirmation ? 'Reservation Confirmed' : 'Curate Your Sanctuary Stay'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-obsidian/80 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {confirmation ? (
          <div className="p-6 sm:p-10">
            <div className="mx-auto max-w-2xl rounded-3xl border border-gold/30 bg-obsidian/90 p-7 text-center sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-champagne/60 bg-gold/15 text-champagne">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>

              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                Reference · {confirmation.referenceCode}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-ivory">
                We Await Your Arrival, {confirmation.guestName}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted">
                Your private butler has prepared your dossier and dispatched a
                signed itinerary to{' '}
                <span className="text-ivory">{confirmation.guestEmail}</span>.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-gold/20 bg-charcoal/80 p-5 text-left sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Residence
                  </p>
                  <p className="mt-1 font-serif text-base text-ivory">
                    {confirmation.suiteName}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Occupancy
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {confirmation.guests}{' '}
                    {confirmation.guests === 1 ? 'Guest' : 'Guests'} ·{' '}
                    {confirmation.nights}{' '}
                    {confirmation.nights === 1 ? 'Night' : 'Nights'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Check-in
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {formatReadableDate(confirmation.checkIn)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Check-out
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {formatReadableDate(confirmation.checkOut)}
                  </p>
                </div>
              </div>

              {confirmation.selectedAddons.length > 0 && (
                <div className="mt-5 rounded-2xl border border-gold/15 bg-charcoal/50 p-4 text-left">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                    Included Bespoke Enhancements
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-ivory/85">
                    {confirmation.selectedAddons.map((addon) => (
                      <li key={addon.id} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{addon.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-5">
                <span className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guaranteed Stay Total
                </span>
                <span className="font-serif text-2xl font-semibold metallic-gold-text">
                  {formatCurrency(confirmation.totalAmount)}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="rounded-full border border-gold/35 px-6 py-3 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
                >
                  Modify Preferences
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="metallic-gold-btn rounded-full px-7 py-3 text-xs uppercase tracking-[0.2em]"
                >
                  Return To HOTEL +
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12"
          >
            {/* Left Form Column */}
            <div className="space-y-7 lg:col-span-7">
              {/* Dates & Guests */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                  1. Stay Dates &amp; Residence
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted">
                      <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Check-in
                    </span>
                    <input
                      type="date"
                      min={TODAY_ISO}
                      value={formData.checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory focus:border-champagne focus:outline-none"
                    />
                    {errors.checkIn && (
                      <span className="text-xs text-amber-400">{errors.checkIn}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted">
                      <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Check-out
                    </span>
                    <input
                      type="date"
                      min={addDaysToIsoDate(formData.checkIn, 1)}
                      value={formData.checkOut}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, checkOut: e.target.value }));
                        setErrors((prev) => ({ ...prev, checkOut: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory focus:border-champagne focus:outline-none"
                    />
                    {errors.checkOut && (
                      <span className="text-xs text-amber-400">{errors.checkOut}</span>
                    )}
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                      Selected Suite
                    </span>
                    <LuxurySelect
                      ariaLabel="Select suite"
                      value={formData.suiteId}
                      options={SUITE_OPTIONS}
                      onChange={(nextSuiteId) => {
                        setFormData((prev) => ({ ...prev, suiteId: nextSuiteId }));
                        setErrors((prev) => ({ ...prev, guests: undefined }));
                      }}
                      buttonClassName="h-11"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted">
                      <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Guests (Max {selectedSuite.maxGuests})
                    </span>
                    <LuxurySelect
                      ariaLabel="Guests in booking"
                      value={String(formData.guests)}
                      options={GUEST_OPTIONS}
                      onChange={(nextGuests) => {
                        setFormData((prev) => ({
                          ...prev,
                          guests: Number(nextGuests),
                        }));
                        setErrors((prev) => ({ ...prev, guests: undefined }));
                      }}
                      buttonClassName="h-11"
                    />
                    {errors.guests && (
                      <span className="text-xs text-amber-400">{errors.guests}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                  2. Curated Sanctuary Enhancements
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ADDONS.map((addon) => {
                    const isSelected = formData.selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                          isSelected
                            ? 'border-champagne bg-gold/10 shadow-gold'
                            : 'border-gold/20 bg-obsidian/70 hover:border-gold/45'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                              {addon.category}
                            </span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                isSelected
                                  ? 'border-champagne bg-champagne text-obsidian'
                                  : 'border-gold/35 text-transparent'
                              }`}
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                          <p className="mt-1.5 font-serif text-base text-ivory">
                            {addon.name}
                          </p>
                          <p className="mt-1 text-xs font-light leading-relaxed text-muted">
                            {addon.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between border-t border-gold/10 pt-2.5">
                          <span className="text-[11px] text-muted">{addon.detail}</span>
                          <span className="ml-2 shrink-0 font-serif text-sm font-medium text-champagne">
                            +{formatCurrency(addon.price)}{' '}
                            <span className="font-sans text-[10px] text-muted">
                              {formatPricingUnit(addon.pricingUnit)}
                            </span>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Details */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne">
                  3. Guest Registration
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      placeholder="Elena Rostova"
                      value={formData.guestName}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, guestName: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted/50 focus:border-champagne focus:outline-none"
                    />
                    {errors.guestName && (
                      <span className="text-xs text-amber-400">{errors.guestName}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      placeholder="elena@private-office.ch"
                      value={formData.guestEmail}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, guestEmail: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestEmail: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted/50 focus:border-champagne focus:outline-none"
                    />
                    {errors.guestEmail && (
                      <span className="text-xs text-amber-400">{errors.guestEmail}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                      Private Phone *
                    </span>
                    <input
                      type="tel"
                      placeholder="+41 44 500 12 34"
                      value={formData.guestPhone}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, guestPhone: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestPhone: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted/50 focus:border-champagne focus:outline-none"
                    />
                    {errors.guestPhone && (
                      <span className="text-xs text-amber-400">{errors.guestPhone}</span>
                    )}
                  </label>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                      Arrival Window
                    </span>
                    <LuxurySelect
                      ariaLabel="Arrival Window"
                      value={formData.arrivalTime}
                      options={ARRIVAL_OPTIONS}
                      onChange={(nextArrival) =>
                        setFormData((prev) => ({ ...prev, arrivalTime: nextArrival }))
                      }
                      buttonClassName="h-11"
                    />
                  </div>
                </div>

                <label className="mt-4 flex flex-col gap-1.5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                    Bespoke Requests &amp; Dietary Notes
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Pillow firmness, private thermal time slot, chilled Krug on arrival..."
                    value={formData.specialRequests}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specialRequests: e.target.value,
                      }))
                    }
                    className="rounded-xl border border-gold/25 bg-obsidian p-3.5 text-sm text-ivory placeholder:text-muted/50 focus:border-champagne focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Right Summary Column */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-gold/30 bg-obsidian/90 p-6">
                <div className="overflow-hidden rounded-2xl">
                  <LuxuryImage
                    src={selectedSuite.imageUrl}
                    alt={selectedSuite.imageAlt}
                    fallbackGradient={selectedSuite.fallbackGradient}
                    className="h-40 w-full"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                    {selectedSuite.floor} · {selectedSuite.view}
                  </p>
                  <h4 className="mt-1 font-serif text-xl font-medium text-ivory">
                    {selectedSuite.name}
                  </h4>
                  <p className="mt-1 text-xs text-muted">
                    {formatReadableDate(formData.checkIn)} —{' '}
                    {formatReadableDate(formData.checkOut)} · {totals.nights}{' '}
                    {totals.nights === 1 ? 'Night' : 'Nights'} · {formData.guests}{' '}
                    {formData.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>

                <div className="gold-hairline my-5" />

                {/* Itemized Totals */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between text-ivory/90">
                    <span>
                      {formatCurrency(selectedSuite.pricePerNight)} × {totals.nights}{' '}
                      {totals.nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span>{formatCurrency(totals.suiteSubtotal)}</span>
                  </div>

                  {selectedAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between text-xs text-muted"
                    >
                      <span>{addon.name}</span>
                      <span className="text-ivory/85">
                        +{formatCurrency(
                          computeAddonLineTotal(addon, totals.nights, formData.guests)
                        )}
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>Concierge Service &amp; City Taxes (12%)</span>
                    <span>{formatCurrency(totals.serviceAndTax)}</span>
                  </div>

                  <div className="border-t border-gold/20 pt-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-champagne">
                        Estimated Total
                      </span>
                      <span className="font-serif text-2xl font-semibold metallic-gold-text">
                        {formatCurrency(totals.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="metallic-gold-btn mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs uppercase tracking-[0.2em]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm Reservation</span>
                </button>

                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-muted">
                  <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>No charge today · Flexible cancellation 48h prior</span>
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
