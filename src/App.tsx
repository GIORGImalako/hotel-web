import { useCallback, useMemo, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Philosophy } from './components/Philosophy';
import { Suites } from './components/Suites';
import { WellnessShowcase } from './components/WellnessShowcase';
import type { BookingInitialState } from './types/hotel';
import { addDaysToIsoDate, TODAY_ISO } from './utils/booking';

export function App() {
  const defaultBooking = useMemo<BookingInitialState>(
    () => ({
      checkIn: addDaysToIsoDate(TODAY_ISO, 2),
      checkOut: addDaysToIsoDate(TODAY_ISO, 5),
      guests: 2,
      suiteId: 'sovereign-skyline',
    }),
    []
  );

  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingInitialState, setBookingInitialState] =
    useState<BookingInitialState>(defaultBooking);

  const handleOpenDefaultBooking = useCallback((): void => {
    setBookingInitialState((prev) => ({
      ...prev,
      preselectedAddonIds: undefined,
    }));
    setIsBookingOpen(true);
  }, []);

  const handleQuickBook = useCallback((nextState: BookingInitialState): void => {
    setBookingInitialState(nextState);
    setIsBookingOpen(true);
  }, []);

  const handleSelectSuite = useCallback((suiteId: string): void => {
    setBookingInitialState((prev) => ({
      ...prev,
      suiteId,
    }));
    setIsBookingOpen(true);
  }, []);

  const handleReserveWithAddon = useCallback((addonId: string): void => {
    setBookingInitialState((prev) => ({
      ...prev,
      preselectedAddonIds: [addonId],
    }));
    setIsBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback((): void => {
    setIsBookingOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Navbar onOpenBooking={handleOpenDefaultBooking} />

      <main>
        <Hero
          defaultBooking={defaultBooking}
          onQuickBook={handleQuickBook}
        />
        <Philosophy />
        <WellnessShowcase onReserveWithAddon={handleReserveWithAddon} />
        <Suites onSelectSuite={handleSelectSuite} />
      </main>

      <Footer onOpenBooking={handleOpenDefaultBooking} />

      {isBookingOpen && (
        <BookingModal
          initialState={bookingInitialState}
          onClose={handleCloseBooking}
        />
      )}
    </div>
  );
}

export default App;
