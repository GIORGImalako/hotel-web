import { useCallback, useMemo, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CompareSuitesModal } from './components/CompareSuitesModal';
import { FloorPlanModal } from './components/FloorPlanModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MyBookingModal } from './components/MyBookingModal';
import { Navbar } from './components/Navbar';
import { Philosophy } from './components/Philosophy';
import { Suites } from './components/Suites';
import { ToastContainer } from './components/ToastContainer';
import { WellnessShowcase } from './components/WellnessShowcase';
import { useLanguage } from './hooks/useLanguage';
import { useToast } from './hooks/useToast';
import type {
  BookingInitialState,
  HeroAvailabilityState,
  SavedReservation,
} from './types/hotel';
import {
  addDaysToIsoDate,
  formatReadableDate,
  TODAY_ISO,
} from './utils/booking';
import {
  cancelReservation,
  getActiveReservation,
  saveReservation,
} from './utils/reservations';

export function App() {
  const { locale, dictionary, suites } = useLanguage();
  const { showToast } = useToast();

  const defaultAvailability = useMemo<HeroAvailabilityState>(
    () => ({
      checkIn: addDaysToIsoDate(TODAY_ISO, 2),
      checkOut: addDaysToIsoDate(TODAY_ISO, 5),
      guests: 2,
    }),
    []
  );

  const [availability, setAvailability] =
    useState<HeroAvailabilityState>(defaultAvailability);
  const [hasCheckedAvailability, setHasCheckedAvailability] =
    useState<boolean>(false);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingInitialState, setBookingInitialState] =
    useState<BookingInitialState>({
      ...defaultAvailability,
      suiteId: 'sovereign-skyline',
    });

  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [floorPlanSuiteId, setFloorPlanSuiteId] = useState<string | null>(null);
  const [isMyBookingOpen, setIsMyBookingOpen] = useState<boolean>(false);
  const [activeReservation, setActiveReservation] =
    useState<SavedReservation | null>(() => getActiveReservation());

  const scrollToSuites = useCallback((): void => {
    const target = document.getElementById('suites');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAvailabilityChange = useCallback(
    (next: HeroAvailabilityState): void => {
      setAvailability(next);
    },
    []
  );

  const handleCheckAvailability = useCallback(
    (next: HeroAvailabilityState): void => {
      setAvailability(next);
      setHasCheckedAvailability(true);
      scrollToSuites();
      showToast({
        title: dictionary.toasts.availabilityFilteredTitle,
        message: dictionary.toasts.availabilityFilteredBody
          .replace('{guests}', dictionary.grammar.formatGuests(next.guests))
          .replace('{checkIn}', formatReadableDate(next.checkIn, locale))
          .replace('{checkOut}', formatReadableDate(next.checkOut, locale)),
        type: 'info',
      });
    },
    [scrollToSuites, showToast, dictionary, locale]
  );

  const handleOpenDefaultBooking = useCallback((): void => {
    setBookingInitialState((prev) => ({
      ...prev,
      checkIn: availability.checkIn,
      checkOut: availability.checkOut,
      guests: availability.guests,
      preselectedAddonIds: undefined,
    }));
    setIsBookingOpen(true);
  }, [availability]);

  const handleSelectSuite = useCallback(
    (suiteId: string): void => {
      setBookingInitialState({
        checkIn: availability.checkIn,
        checkOut: availability.checkOut,
        guests: availability.guests,
        suiteId,
      });
      setIsBookingOpen(true);
    },
    [availability]
  );

  const handleReserveWithAddon = useCallback(
    (addonId: string): void => {
      setBookingInitialState((prev) => ({
        ...prev,
        checkIn: availability.checkIn,
        checkOut: availability.checkOut,
        guests: availability.guests,
        preselectedAddonIds: [addonId],
      }));
      setIsBookingOpen(true);
    },
    [availability]
  );

  const handleCloseBooking = useCallback((): void => {
    setIsBookingOpen(false);
  }, []);

  const handleReservationCreated = useCallback(
    (reservation: SavedReservation): void => {
      const updated = saveReservation(reservation);
      setActiveReservation(updated[0] ?? reservation);
    },
    []
  );

  const handleCancelReservation = useCallback((referenceCode: string): void => {
    const remaining = cancelReservation(referenceCode);
    setActiveReservation(remaining[0] ?? null);
  }, []);

  const floorPlanSuite = useMemo(
    () =>
      floorPlanSuiteId
        ? suites.find((suite) => suite.id === floorPlanSuiteId) ?? null
        : null,
    [floorPlanSuiteId, suites]
  );

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navbar
        onOpenBooking={handleOpenDefaultBooking}
        onOpenMyBooking={() => setIsMyBookingOpen(true)}
        hasActiveReservation={activeReservation !== null}
      />

      <main>
        <Hero
          availability={availability}
          onAvailabilityChange={handleAvailabilityChange}
          onCheckAvailability={handleCheckAvailability}
        />
        <Philosophy />
        <WellnessShowcase onReserveWithAddon={handleReserveWithAddon} />
        <Suites
          requestedGuests={availability.guests}
          hasCheckedAvailability={hasCheckedAvailability}
          onSelectSuite={handleSelectSuite}
          onOpenCompare={() => setIsCompareOpen(true)}
          onOpenFloorPlan={(suiteId) => setFloorPlanSuiteId(suiteId)}
        />
      </main>

      <Footer onOpenBooking={handleOpenDefaultBooking} />

      {isCompareOpen && (
        <CompareSuitesModal
          requestedGuests={availability.guests}
          onSelectSuite={handleSelectSuite}
          onClose={() => setIsCompareOpen(false)}
        />
      )}

      {floorPlanSuite && (
        <FloorPlanModal
          suite={floorPlanSuite}
          onSelectSuite={handleSelectSuite}
          onClose={() => setFloorPlanSuiteId(null)}
        />
      )}

      {isMyBookingOpen && (
        <MyBookingModal
          activeReservation={activeReservation}
          onCancelReservation={handleCancelReservation}
          onExploreSuites={scrollToSuites}
          onClose={() => setIsMyBookingOpen(false)}
        />
      )}

      {isBookingOpen && (
        <BookingModal
          initialState={bookingInitialState}
          onReservationCreated={handleReservationCreated}
          onClose={handleCloseBooking}
        />
      )}

      <ToastContainer />
    </div>
  );
}

export default App;
