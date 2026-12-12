import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useCurrency } from '../hooks/useCurrency';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../hooks/useToast';
import type {
  Addon,
  BookingConfirmation,
  BookingFormData,
  BookingInitialState,
  BookingValidationErrors,
  SavedReservation,
} from '../types/hotel';
import {
  addDaysToIsoDate,
  calculateBookingTotals,
  calculateNights,
  computeAddonLineTotal,
  formatPricingUnit,
  formatReadableDate,
  TODAY_ISO,
} from '../utils/booking';
import {
  copyTextToClipboard,
  generateBookingReference,
} from '../utils/reservations';
import { LuxuryImage } from './LuxuryImage';
import { LuxurySelect } from './LuxurySelect';
import type { LuxurySelectOption } from './LuxurySelect';

interface BookingModalProps {
  readonly initialState: BookingInitialState;
  readonly onReservationCreated: (reservation: SavedReservation) => void;
  readonly onClose: () => void;
}

const GUEST_NUMBERS: readonly number[] = [1, 2, 3, 4, 5, 6];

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
    arrivalTime: '0',
    specialRequests: '',
  };
}

export function BookingModal({
  initialState,
  onReservationCreated,
  onClose,
}: BookingModalProps) {
  const { locale, dictionary, suites, addons } = useLanguage();
  const { currency, convertFromUsd, formatPrice } = useCurrency();
  const { showToast } = useToast();

  const [formData, setFormData] = useState<BookingFormData>(() =>
    buildInitialFormData(initialState)
  );
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, isSubmitting]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const suiteOptions = useMemo<readonly LuxurySelectOption[]>(
    () =>
      suites.map((suite) => ({
        value: suite.id,
        label: `${suite.name} (${formatPrice(suite.pricePerNight)}${dictionary.booking.summaryNightRateSeparator})`,
      })),
    [suites, formatPrice, dictionary]
  );

  const guestOptions = useMemo<readonly LuxurySelectOption[]>(
    () =>
      GUEST_NUMBERS.map((num) => ({
        value: String(num),
        label: dictionary.grammar.formatGuests(num),
      })),
    [dictionary]
  );

  const arrivalOptions = useMemo<readonly LuxurySelectOption[]>(
    () =>
      dictionary.booking.arrivalOptions.map((label, index) => ({
        value: String(index),
        label,
      })),
    [dictionary]
  );

  const selectedSuite = useMemo(
    () => suites.find((suite) => suite.id === formData.suiteId) ?? suites[0],
    [suites, formData.suiteId]
  );

  const selectedAddons = useMemo<readonly Addon[]>(
    () => addons.filter((addon) => formData.selectedAddonIds.includes(addon.id)),
    [addons, formData.selectedAddonIds]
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
      nextErrors.checkIn = dictionary.booking.errors.checkIn;
    }
    if (!formData.checkOut || rawNights < 1) {
      nextErrors.checkOut = dictionary.booking.errors.checkOut;
    }
    if (selectedSuite && formData.guests > selectedSuite.maxGuests) {
      nextErrors.guests = dictionary.booking.errors.maxGuests
        .replace('{suite}', selectedSuite.name)
        .replace('{max}', String(selectedSuite.maxGuests));
    }
    if (formData.guestName.trim().length < 2) {
      nextErrors.guestName = dictionary.booking.errors.guestName;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.guestEmail.trim())) {
      nextErrors.guestEmail = dictionary.booking.errors.guestEmail;
    }
    const digitsCount = formData.guestPhone.replace(/\D/g, '').length;
    if (digitsCount < 7) {
      nextErrors.guestPhone = dictionary.booking.errors.guestPhone;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const trimmedName = formData.guestName.trim();
    const trimmedEmail = formData.guestEmail.trim();
    const trimmedPhone = formData.guestPhone.trim();
    const arrivalIndex = Number(formData.arrivalTime);
    const arrivalLabel =
      dictionary.booking.arrivalOptions[arrivalIndex] ??
      dictionary.booking.arrivalOptions[0];

    submitTimerRef.current = window.setTimeout(() => {
      const referenceCode = generateBookingReference();

      const savedReservation: SavedReservation = {
        referenceCode,
        guestName: trimmedName,
        guestEmail: trimmedEmail,
        guestPhone: trimmedPhone,
        arrivalTime: arrivalLabel,
        specialRequests: formData.specialRequests.trim(),
        suiteId: selectedSuite.id,
        suiteName: selectedSuite.name,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        nights: totals.nights,
        guests: formData.guests,
        selectedAddonIds: selectedAddons.map((addon) => addon.id),
        selectedAddonNames: selectedAddons.map((addon) => addon.name),
        suiteSubtotalUsd: totals.suiteSubtotal,
        addonsSubtotalUsd: totals.addonsSubtotal,
        serviceAndTaxUsd: totals.serviceAndTax,
        totalAmountUsd: totals.totalAmount,
        totalAmountInBookedCurrency: convertFromUsd(totals.totalAmount),
        bookedCurrency: currency,
        createdAt: new Date().toISOString(),
      };

      onReservationCreated(savedReservation);

      setConfirmation({
        referenceCode,
        suiteId: selectedSuite.id,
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
        guestName: trimmedName,
        guestEmail: trimmedEmail,
      });

      setIsSubmitting(false);

      showToast({
        title: dictionary.toasts.reservationConfirmedTitle,
        message: dictionary.toasts.reservationConfirmedBody
          .replace('{code}', referenceCode)
          .replace('{suite}', selectedSuite.name),
        type: 'success',
      });
    }, 1000);
  };

  const handleCopyReference = async (code: string): Promise<void> => {
    await copyTextToClipboard(code);
    setCopiedCode(true);
    showToast({
      title: dictionary.toasts.referenceCopiedTitle,
      message: dictionary.toasts.referenceCopiedBody.replace('{code}', code),
      type: 'success',
    });
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const confirmedSuiteName = selectedSuite.name;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6"
      onClick={() => {
        if (!isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        className="modal-animate-in luxury-scrollbar relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-gold/35 bg-charcoal shadow-obsidian"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-gold/20 bg-charcoal/95 px-6 py-5 backdrop-blur-lg sm:px-8">
          <div>
            <p
              data-i18n="booking.conciergeEyebrow"
              className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold"
            >
              {dictionary.booking.conciergeEyebrow}
            </p>
            <h2
              id="booking-modal-title"
              data-i18n={
                confirmation ? 'booking.confirmedTitle' : 'booking.modalTitle'
              }
              className="mt-1 font-serif text-xl font-medium text-ivory sm:text-2xl"
            >
              {confirmation
                ? dictionary.booking.confirmedTitle
                : dictionary.booking.modalTitle}
            </h2>
          </div>

          <button
            type="button"
            aria-label={dictionary.booking.closeAria}
            data-i18n-aria="booking.closeAria"
            disabled={isSubmitting}
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-obsidian/80 text-ivory transition-colors hover:border-champagne hover:text-champagne disabled:opacity-50"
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

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                  <span data-i18n="booking.confirmation.referencePrefix">
                    {dictionary.booking.confirmation.referencePrefix}
                  </span>{' '}
                  · {confirmation.referenceCode}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopyReference(confirmation.referenceCode)
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-charcoal px-3.5 py-1 text-[11px] font-medium text-champagne transition-colors hover:border-champagne hover:bg-gold/15"
                >
                  {copiedCode ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedCode
                      ? dictionary.booking.confirmation.copiedReferenceCode
                      : dictionary.booking.confirmation.copyReferenceCode}
                  </span>
                </button>
              </div>

              <h3 className="mt-3 font-serif text-3xl font-medium text-ivory">
                <span data-i18n="booking.confirmation.awaitArrivalPrefix">
                  {dictionary.booking.confirmation.awaitArrivalPrefix}
                </span>{' '}
                {confirmation.guestName}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted">
                <span data-i18n="booking.confirmation.dispatchedPrefix">
                  {dictionary.booking.confirmation.dispatchedPrefix}
                </span>{' '}
                <span className="text-ivory">{confirmation.guestEmail}</span>
                {dictionary.booking.confirmation.dispatchedSuffix}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-gold/20 bg-charcoal/80 p-5 text-left sm:grid-cols-2">
                <div>
                  <p
                    data-i18n="booking.confirmation.residenceLabel"
                    className="text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    {dictionary.booking.confirmation.residenceLabel}
                  </p>
                  <p className="mt-1 font-serif text-base text-ivory">
                    {confirmedSuiteName}
                  </p>
                </div>
                <div>
                  <p
                    data-i18n="booking.confirmation.occupancyLabel"
                    className="text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    {dictionary.booking.confirmation.occupancyLabel}
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {dictionary.grammar.formatGuests(confirmation.guests)} ·{' '}
                    {dictionary.grammar.formatNights(confirmation.nights)}
                  </p>
                </div>
                <div>
                  <p
                    data-i18n="booking.confirmation.checkInLabel"
                    className="text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    {dictionary.booking.confirmation.checkInLabel}
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {formatReadableDate(confirmation.checkIn, locale)}
                  </p>
                </div>
                <div>
                  <p
                    data-i18n="booking.confirmation.checkOutLabel"
                    className="text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    {dictionary.booking.confirmation.checkOutLabel}
                  </p>
                  <p className="mt-1 text-sm text-ivory">
                    {formatReadableDate(confirmation.checkOut, locale)}
                  </p>
                </div>
              </div>

              {selectedAddons.length > 0 && (
                <div className="mt-5 rounded-2xl border border-gold/15 bg-charcoal/50 p-4 text-left">
                  <p
                    data-i18n="booking.confirmation.includedEnhancements"
                    className="text-[10px] uppercase tracking-[0.18em] text-gold"
                  >
                    {dictionary.booking.confirmation.includedEnhancements}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-ivory/85">
                    {selectedAddons.map((addon) => (
                      <li key={addon.id} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{addon.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-5">
                <span
                  data-i18n="booking.confirmation.guaranteedTotal"
                  className="text-xs uppercase tracking-[0.18em] text-muted"
                >
                  {dictionary.booking.confirmation.guaranteedTotal}
                </span>
                <span className="font-serif text-2xl font-semibold metallic-gold-text">
                  {formatPrice(confirmation.totalAmount)}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  data-i18n="booking.confirmation.modifyPreferences"
                  onClick={() => setConfirmation(null)}
                  className="rounded-full border border-gold/35 px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
                >
                  {dictionary.booking.confirmation.modifyPreferences}
                </button>
                <button
                  type="button"
                  data-i18n="booking.confirmation.returnToHotel"
                  onClick={onClose}
                  className="metallic-gold-btn rounded-full px-7 py-3 text-xs uppercase tracking-[0.18em]"
                >
                  {dictionary.booking.confirmation.returnToHotel}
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
                <h3
                  data-i18n="booking.step1"
                  className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne"
                >
                  {dictionary.booking.step1}
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted">
                      <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span data-i18n="booking.checkIn">
                        {dictionary.booking.checkIn}
                      </span>
                    </span>
                    <input
                      type="date"
                      min={TODAY_ISO}
                      value={formData.checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory focus:border-champagne focus:outline-none"
                    />
                    {errors.checkIn && (
                      <span className="text-xs text-status-error">{errors.checkIn}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted">
                      <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span data-i18n="booking.checkOut">
                        {dictionary.booking.checkOut}
                      </span>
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
                      <span className="text-xs text-status-error">{errors.checkOut}</span>
                    )}
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <span
                      data-i18n="booking.selectedSuite"
                      className="text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {dictionary.booking.selectedSuite}
                    </span>
                    <LuxurySelect
                      ariaLabel={dictionary.booking.selectSuiteAria}
                      dataI18nAria="booking.selectSuiteAria"
                      value={formData.suiteId}
                      options={suiteOptions}
                      onChange={(nextSuiteId) => {
                        setFormData((prev) => ({ ...prev, suiteId: nextSuiteId }));
                        setErrors((prev) => ({ ...prev, guests: undefined }));
                      }}
                      buttonClassName="h-11"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted">
                      <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>
                        <span data-i18n="booking.guestsLabelPrefix">
                          {dictionary.booking.guestsLabelPrefix}
                        </span>{' '}
                        ({dictionary.booking.maxShort} {selectedSuite.maxGuests})
                      </span>
                    </span>
                    <LuxurySelect
                      ariaLabel={dictionary.booking.guestsAria}
                      dataI18nAria="booking.guestsAria"
                      value={String(formData.guests)}
                      options={guestOptions}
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
                      <span className="text-xs text-status-error">{errors.guests}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Add-ons: Curate Your Stay */}
              <div>
                <h3
                  data-i18n="booking.step2"
                  className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne"
                >
                  {dictionary.booking.step2}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {addons.map((addon) => {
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
                            <span
                              data-i18n={`booking.addons.${addon.id}.category`}
                              className="text-[10px] uppercase tracking-[0.18em] text-gold"
                            >
                              {addon.category}
                            </span>
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                isSelected
                                  ? 'border-champagne bg-champagne text-[var(--btn-gold-text)]'
                                  : 'border-gold/35 text-transparent'
                              }`}
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                          <p
                            data-i18n={`booking.addons.${addon.id}.name`}
                            className="mt-1.5 font-serif text-base text-ivory"
                          >
                            {addon.name}
                          </p>
                          <p
                            data-i18n={`booking.addons.${addon.id}.description`}
                            className="mt-1 text-xs font-light leading-relaxed text-muted"
                          >
                            {addon.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-gold/10 pt-2.5">
                          <span
                            data-i18n={`booking.addons.${addon.id}.detail`}
                            className="text-[11px] text-muted"
                          >
                            {addon.detail}
                          </span>
                          <span className="ml-2 shrink-0 font-serif text-sm font-medium text-champagne">
                            +{formatPrice(addon.price)}{' '}
                            <span className="font-sans text-[10px] text-muted">
                              {formatPricingUnit(
                                addon.pricingUnit,
                                dictionary.booking.pricingUnits
                              )}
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
                <h3
                  data-i18n="booking.step3"
                  className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne"
                >
                  {dictionary.booking.step3}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span
                      data-i18n="booking.fullNameLabel"
                      className="text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {dictionary.booking.fullNameLabel}
                    </span>
                    <input
                      type="text"
                      placeholder={dictionary.booking.fullNamePlaceholder}
                      data-i18n-placeholder="booking.fullNamePlaceholder"
                      value={formData.guestName}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, guestName: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted/60 focus:border-champagne focus:outline-none"
                    />
                    {errors.guestName && (
                      <span className="text-xs text-status-error">{errors.guestName}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span
                      data-i18n="booking.emailLabel"
                      className="text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {dictionary.booking.emailLabel}
                    </span>
                    <input
                      type="email"
                      placeholder={dictionary.booking.emailPlaceholder}
                      data-i18n-placeholder="booking.emailPlaceholder"
                      value={formData.guestEmail}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, guestEmail: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestEmail: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted/60 focus:border-champagne focus:outline-none"
                    />
                    {errors.guestEmail && (
                      <span className="text-xs text-status-error">{errors.guestEmail}</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span
                      data-i18n="booking.phoneLabel"
                      className="text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {dictionary.booking.phoneLabel}
                    </span>
                    <input
                      type="tel"
                      placeholder={dictionary.booking.phonePlaceholder}
                      data-i18n-placeholder="booking.phonePlaceholder"
                      value={formData.guestPhone}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, guestPhone: e.target.value }));
                        setErrors((prev) => ({ ...prev, guestPhone: undefined }));
                      }}
                      className="h-11 rounded-xl border border-gold/25 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted/60 focus:border-champagne focus:outline-none"
                    />
                    {errors.guestPhone && (
                      <span className="text-xs text-status-error">{errors.guestPhone}</span>
                    )}
                  </label>

                  <div className="flex flex-col gap-1.5">
                    <span
                      data-i18n="booking.arrivalLabel"
                      className="text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {dictionary.booking.arrivalLabel}
                    </span>
                    <LuxurySelect
                      ariaLabel={dictionary.booking.arrivalAria}
                      dataI18nAria="booking.arrivalAria"
                      value={formData.arrivalTime}
                      options={arrivalOptions}
                      onChange={(nextArrival) =>
                        setFormData((prev) => ({ ...prev, arrivalTime: nextArrival }))
                      }
                      buttonClassName="h-11"
                    />
                  </div>
                </div>

                <label className="mt-4 flex flex-col gap-1.5">
                  <span
                    data-i18n="booking.specialRequestsLabel"
                    className="text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    {dictionary.booking.specialRequestsLabel}
                  </span>
                  <textarea
                    rows={3}
                    placeholder={dictionary.booking.specialRequestsPlaceholder}
                    data-i18n-placeholder="booking.specialRequestsPlaceholder"
                    value={formData.specialRequests}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        specialRequests: e.target.value,
                      }))
                    }
                    className="rounded-xl border border-gold/25 bg-obsidian p-3.5 text-sm text-ivory placeholder:text-muted/60 focus:border-champagne focus:outline-none"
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
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    {selectedSuite.floor} · {selectedSuite.view}
                  </p>
                  <h4 className="mt-1 font-serif text-xl font-medium text-ivory">
                    {selectedSuite.name}
                  </h4>
                  <p className="mt-1 text-xs text-muted">
                    {formatReadableDate(formData.checkIn, locale)} —{' '}
                    {formatReadableDate(formData.checkOut, locale)} ·{' '}
                    {dictionary.grammar.formatNights(totals.nights)} ·{' '}
                    {dictionary.grammar.formatGuests(formData.guests)}
                  </p>
                </div>

                <div className="gold-hairline my-5" />

                {/* Itemized Totals */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between text-ivory/90">
                    <span>
                      {formatPrice(selectedSuite.pricePerNight)} ×{' '}
                      {dictionary.grammar.formatNights(totals.nights)}
                    </span>
                    <span>{formatPrice(totals.suiteSubtotal)}</span>
                  </div>

                  {selectedAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-2 text-xs text-muted"
                    >
                      <span>{addon.name}</span>
                      <span className="shrink-0 text-ivory/85">
                        +{formatPrice(
                          computeAddonLineTotal(addon, totals.nights, formData.guests)
                        )}
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span data-i18n="booking.conciergeTaxLabel">
                      {dictionary.booking.conciergeTaxLabel}
                    </span>
                    <span className="shrink-0">{formatPrice(totals.serviceAndTax)}</span>
                  </div>

                  <div className="border-t border-gold/20 pt-3">
                    <div className="flex items-baseline justify-between">
                      <span
                        data-i18n="booking.estimatedTotalLabel"
                        className="text-xs uppercase tracking-[0.18em] text-champagne"
                      >
                        {dictionary.booking.estimatedTotalLabel}
                      </span>
                      <span className="font-serif text-2xl font-semibold metallic-gold-text">
                        {formatPrice(totals.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="metallic-gold-btn mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs uppercase tracking-[0.18em] disabled:cursor-wait disabled:opacity-85"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                      <span>{dictionary.booking.confirmingAvailability}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span data-i18n="booking.confirmReservation">
                        {dictionary.booking.confirmReservation}
                      </span>
                    </>
                  )}
                </button>

                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span data-i18n="booking.guaranteeNote">
                    {dictionary.booking.guaranteeNote}
                  </span>
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
