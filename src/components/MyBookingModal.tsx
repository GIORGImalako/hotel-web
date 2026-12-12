import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  BookmarkCheck,
  Calendar,
  Check,
  Copy,
  Search,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useCurrency } from '../hooks/useCurrency';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../hooks/useToast';
import type { SavedReservation } from '../types/hotel';
import { formatReadableDate } from '../utils/booking';
import { copyTextToClipboard, findReservation } from '../utils/reservations';

interface MyBookingModalProps {
  readonly activeReservation: SavedReservation | null;
  readonly onCancelReservation: (referenceCode: string) => void;
  readonly onExploreSuites: () => void;
  readonly onClose: () => void;
}

export function MyBookingModal({
  activeReservation,
  onCancelReservation,
  onExploreSuites,
  onClose,
}: MyBookingModalProps) {
  const { locale, dictionary, suites, addons } = useLanguage();
  const { currency, formatPrice, formatBookedAmount } = useCurrency();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [displayedReservation, setDisplayedReservation] =
    useState<SavedReservation | null>(activeReservation);
  const [notFoundError, setNotFoundError] = useState<boolean>(false);
  const [isConfirmingCancel, setIsConfirmingCancel] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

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

  const handleSearch = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const matched = findReservation(searchQuery);
    if (!matched) {
      setNotFoundError(true);
      return;
    }
    setNotFoundError(false);
    setDisplayedReservation(matched);
    setIsConfirmingCancel(false);
  };

  const handleCopyCode = async (code: string): Promise<void> => {
    await copyTextToClipboard(code);
    setCopiedCode(true);
    showToast({
      title: dictionary.toasts.referenceCopiedTitle,
      message: dictionary.toasts.referenceCopiedBody.replace('{code}', code),
      type: 'success',
    });
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleConfirmCancel = (): void => {
    if (!displayedReservation) {
      return;
    }
    const cancelledCode = displayedReservation.referenceCode;
    onCancelReservation(cancelledCode);
    setDisplayedReservation(null);
    setIsConfirmingCancel(false);
    showToast({
      title: dictionary.toasts.reservationCancelledTitle,
      message: dictionary.toasts.reservationCancelledBody.replace(
        '{code}',
        cancelledCode
      ),
      type: 'info',
    });
  };

  const localizedSuiteName = displayedReservation
    ? suites.find((s) => s.id === displayedReservation.suiteId)?.name ??
      displayedReservation.suiteName
    : '';

  const localizedAddonNames = displayedReservation
    ? displayedReservation.selectedAddonIds.map(
        (id, index) =>
          addons.find((a) => a.id === id)?.name ??
          displayedReservation.selectedAddonNames[index] ??
          id
      )
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-booking-title"
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-animate-in luxury-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/35 bg-charcoal shadow-obsidian"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-gold/20 bg-charcoal/95 px-6 py-5 backdrop-blur-lg sm:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
              {dictionary.myBooking.eyebrow}
            </p>
            <h2
              id="my-booking-title"
              className="mt-1 font-serif text-xl font-medium text-ivory sm:text-2xl"
            >
              {dictionary.myBooking.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label={dictionary.myBooking.closeAria}
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-obsidian/80 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          {/* Lookup Search Bar */}
          <form onSubmit={handleSearch} className="space-y-2">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setNotFoundError(false);
                  }}
                  placeholder={dictionary.myBooking.searchPlaceholder}
                  className="h-11 w-full rounded-xl border border-gold/25 bg-obsidian pl-10 pr-4 text-sm text-ivory placeholder:text-muted/60 focus:border-champagne focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-11 shrink-0 rounded-xl border border-gold/45 bg-obsidian px-5 text-xs font-medium uppercase tracking-[0.16em] text-champagne transition-colors hover:border-champagne hover:bg-gold/10"
              >
                {dictionary.myBooking.searchButton}
              </button>
            </div>
            {notFoundError && (
              <p className="text-xs text-status-error">
                {dictionary.myBooking.notFoundMessage}
              </p>
            )}
          </form>

          {/* Saved Reservation Card or Empty State */}
          {displayedReservation ? (
            <div className="rounded-3xl border border-gold/30 bg-obsidian/90 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/15 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne">
                    <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {dictionary.myBooking.activeBookingBadge}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-ivory">
                    {localizedSuiteName}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="font-serif text-lg font-semibold tracking-wider text-champagne">
                    {displayedReservation.referenceCode}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyCode(displayedReservation.referenceCode)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-charcoal px-3.5 py-1.5 text-[11px] font-medium text-ivory transition-colors hover:border-champagne hover:text-champagne"
                  >
                    {copiedCode ? (
                      <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    )}
                    <span>
                      {copiedCode
                        ? dictionary.booking.confirmation.copiedReferenceCode
                        : dictionary.booking.confirmation.copyReferenceCode}
                    </span>
                  </button>
                </div>
              </div>

              {/* Itinerary Details */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dictionary.myBooking.guestLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ivory">
                    {displayedReservation.guestName}
                  </p>
                  <p className="text-xs text-muted">
                    {displayedReservation.guestEmail}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dictionary.booking.confirmation.occupancyLabel}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ivory">
                    <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {dictionary.grammar.formatGuests(displayedReservation.guests)} ·{' '}
                      {dictionary.grammar.formatNights(displayedReservation.nights)}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dictionary.booking.confirmation.checkInLabel}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ivory">
                    <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {formatReadableDate(displayedReservation.checkIn, locale)}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dictionary.booking.confirmation.checkOutLabel}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ivory">
                    <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {formatReadableDate(displayedReservation.checkOut, locale)}
                    </span>
                  </p>
                </div>
              </div>

              {/* Selected Add-ons */}
              {localizedAddonNames.length > 0 && (
                <div className="mt-5 rounded-2xl border border-gold/15 bg-charcoal/60 p-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                    {dictionary.booking.confirmation.includedEnhancements}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-ivory/85">
                    {localizedAddonNames.map((name) => (
                      <li key={name} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Total & Booked Timestamp */}
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-gold/20 pt-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dictionary.myBooking.bookedOnLabel}:{' '}
                    {formatReadableDate(
                      displayedReservation.createdAt.slice(0, 10),
                      locale
                    )}
                  </p>
                  {displayedReservation.bookedCurrency !== currency && (
                    <p className="mt-1 text-[11px] text-muted">
                      ({displayedReservation.bookedCurrency}{' '}
                      {formatBookedAmount(
                        displayedReservation.totalAmountInBookedCurrency,
                        displayedReservation.bookedCurrency
                      )}
                      )
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {dictionary.booking.confirmation.guaranteedTotal}
                  </p>
                  <p className="font-serif text-2xl font-semibold metallic-gold-text">
                    {formatPrice(displayedReservation.totalAmountUsd)}
                  </p>
                </div>
              </div>

              {/* Cancellation Flow */}
              <div className="mt-6 border-t border-gold/15 pt-5">
                {isConfirmingCancel ? (
                  <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-status-error/40 bg-charcoal/80 p-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-ivory/90">
                      {dictionary.myBooking.confirmCancelPrompt}
                    </p>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsConfirmingCancel(false)}
                        className="rounded-full border border-gold/30 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-ivory transition-colors hover:border-champagne"
                      >
                        {dictionary.myBooking.keepReservationButton}
                      </button>
                      <button
                        type="button"
                        onClick={handleConfirmCancel}
                        className="rounded-full bg-status-error px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-opacity hover:opacity-90"
                      >
                        {dictionary.myBooking.confirmCancelButton}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsConfirmingCancel(true)}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:border-status-error/60 hover:text-status-error"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{dictionary.myBooking.cancelReservation}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-gold/25 bg-obsidian/70 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-charcoal text-gold">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium text-ivory">
                {dictionary.myBooking.emptyTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs font-light leading-relaxed text-muted">
                {dictionary.myBooking.emptyDescription}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreSuites();
                }}
                className="metallic-gold-btn mt-6 rounded-full px-6 py-3 text-xs uppercase tracking-[0.18em]"
              >
                {dictionary.myBooking.exploreSuitesButton}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
