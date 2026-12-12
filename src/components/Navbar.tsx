import { useEffect, useState } from 'react';
import { BookmarkCheck, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useCurrency } from '../hooks/useCurrency';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import type { CurrencyCode } from '../types/hotel';
import type { SupportedLocale } from '../types/i18n';

interface NavbarProps {
  readonly onOpenBooking: () => void;
  readonly onOpenMyBooking: () => void;
  readonly hasActiveReservation: boolean;
}

const LOCALE_OPTIONS: readonly {
  readonly code: SupportedLocale;
  readonly label: string;
  readonly nativeName: string;
}[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'ka', label: 'KA', nativeName: 'ქართული' },
  { code: 'ru', label: 'RU', nativeName: 'Русский' },
];

const CURRENCY_OPTIONS: readonly {
  readonly code: CurrencyCode;
  readonly label: string;
}[] = [
  { code: 'USD', label: 'USD $' },
  { code: 'EUR', label: 'EUR €' },
  { code: 'GEL', label: 'GEL ₾' },
];

export function Navbar({
  onOpenBooking,
  onOpenMyBooking,
  hasActiveReservation,
}: NavbarProps) {
  const { locale, setLocale, dictionary, navLinks } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const { theme, toggleTheme } = useTheme();
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      const progress = Math.min(Math.max(window.scrollY / 160, 0), 1);
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const isScrolled = scrollProgress > 0.15;
  const bgAlpha =
    theme === 'light'
      ? (0.88 + scrollProgress * 0.09).toFixed(2)
      : (0.38 + scrollProgress * 0.52).toFixed(2);
  const borderAlpha =
    theme === 'light'
      ? (0.2 + scrollProgress * 0.22).toFixed(2)
      : (0.12 + scrollProgress * 0.26).toFixed(2);

  const handleMobileBookClick = (): void => {
    setIsMobileMenuOpen(false);
    onOpenBooking();
  };

  const handleMobileMyBookingClick = (): void => {
    setIsMobileMenuOpen(false);
    onOpenMyBooking();
  };

  const themeButtonAria =
    theme === 'dark'
      ? dictionary.nav.switchToLightAria
      : dictionary.nav.switchToDarkAria;

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-all duration-500"
      style={{
        backgroundColor: `rgb(var(--color-navbar-rgb) / ${bgAlpha})`,
        backdropFilter: `blur(${Math.round(12 + scrollProgress * 10)}px)`,
        WebkitBackdropFilter: `blur(${Math.round(12 + scrollProgress * 10)}px)`,
        borderBottom: `1px solid rgb(var(--color-accent-gold) / ${borderAlpha})`,
        boxShadow: isScrolled ? 'var(--navbar-shadow)' : 'none',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="font-serif text-xl tracking-[0.26em] text-ivory sm:text-2xl">
            HOTEL{' '}
            <span className="metallic-gold-text inline-block font-semibold transition-transform duration-300 group-hover:scale-110">
              +
            </span>
          </span>
          <span
            data-i18n="nav.sanctuaryTag"
            className="hidden border-l border-gold/25 pl-3 text-[10px] uppercase tracking-[0.24em] text-muted 2xl:inline-block"
          >
            {dictionary.nav.sanctuaryTag}
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label={dictionary.nav.primaryNavAria}
          data-i18n-aria="nav.primaryNavAria"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
          {navLinks.map((link) => {
            const routeKey = link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                data-i18n={`nav.${routeKey}`}
                className="group relative whitespace-nowrap py-1 text-xs font-medium uppercase tracking-[0.18em] text-ivory/85 transition-colors duration-300 hover:text-champagne"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-champagne to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            );
          })}
        </nav>

        {/* Actions: Currency + Language + Theme + My Booking + Book Now + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Currency Switcher (Desktop) */}
          <div
            role="group"
            aria-label={dictionary.nav.currencySwitcherAria}
            data-i18n-aria="nav.currencySwitcherAria"
            className="hidden items-center rounded-full border border-gold/30 bg-charcoal/85 p-0.5 backdrop-blur-md md:inline-flex"
          >
            {CURRENCY_OPTIONS.map((opt) => {
              const isSelected = currency === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCurrency(opt.code)}
                  className={`whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-semibold tracking-[0.08em] transition-all duration-200 ${
                    isSelected
                      ? 'bg-gold/20 text-champagne shadow-[inset_0_0_0_1px_rgba(var(--color-accent-gold),0.45)]'
                      : 'text-muted hover:text-ivory'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Language Switcher (Desktop & Tablet) */}
          <div
            role="group"
            aria-label={dictionary.nav.languageSwitcherAria}
            data-i18n-aria="nav.languageSwitcherAria"
            className="hidden items-center rounded-full border border-gold/30 bg-charcoal/85 p-0.5 backdrop-blur-md sm:inline-flex"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const isSelected = locale === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  lang={opt.code}
                  title={opt.nativeName}
                  aria-pressed={isSelected}
                  onClick={() => setLocale(opt.code)}
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold tracking-[0.1em] transition-all duration-200 ${
                    isSelected
                      ? 'bg-gold/20 text-champagne shadow-[inset_0_0_0_1px_rgba(var(--color-accent-gold),0.45)]'
                      : 'text-muted hover:text-ivory'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Sun / Moon Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeButtonAria}
            data-i18n-aria={
              theme === 'dark' ? 'nav.switchToLightAria' : 'nav.switchToDarkAria'
            }
            title={themeButtonAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-charcoal/85 text-champagne transition-colors hover:border-champagne hover:bg-gold/10"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* My Booking Lookup Trigger */}
          <button
            type="button"
            onClick={onOpenMyBooking}
            className="relative hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/35 bg-charcoal/85 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:border-champagne hover:text-champagne sm:inline-flex"
          >
            <BookmarkCheck className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span data-i18n="nav.myBooking">{dictionary.nav.myBooking}</span>
            {hasActiveReservation && (
              <span
                aria-hidden="true"
                className="ambient-glow ml-0.5 h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"
              />
            )}
          </button>

          {/* Book Now CTA */}
          <button
            type="button"
            onClick={onOpenBooking}
            className="metallic-gold-btn hidden items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.15em] xl:px-5 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span data-i18n="nav.bookNow">{dictionary.nav.bookNow}</span>
          </button>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            aria-label={
              isMobileMenuOpen
                ? dictionary.nav.closeMenuAria
                : dictionary.nav.openMenuAria
            }
            data-i18n-aria={
              isMobileMenuOpen ? 'nav.closeMenuAria' : 'nav.openMenuAria'
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-charcoal/85 text-ivory transition-colors hover:border-champagne hover:text-champagne lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            {hasActiveReservation && !isMobileMenuOpen && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold sm:hidden"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Down Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isMobileMenuOpen}
        className={`overflow-hidden transition-all duration-500 ease-out lg:hidden ${
          isMobileMenuOpen
            ? 'max-h-[34rem] border-t border-gold/20 opacity-100'
            : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label={dictionary.nav.mobileNavAria}
          data-i18n-aria="nav.mobileNavAria"
          className="flex flex-col gap-1 bg-obsidian/95 px-6 py-6 backdrop-blur-xl"
        >
          {/* Mobile Currency Switcher */}
          <div className="mb-2 flex items-center justify-between border-b border-gold/15 pb-3 md:hidden">
            <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
              {dictionary.nav.currencySwitcherAria}
            </span>
            <div
              role="group"
              aria-label={dictionary.nav.currencySwitcherAria}
              className="inline-flex items-center rounded-full border border-gold/30 bg-charcoal p-0.5"
            >
              {CURRENCY_OPTIONS.map((opt) => {
                const isSelected = currency === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    aria-pressed={isSelected}
                    onClick={() => setCurrency(opt.code)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] transition-all ${
                      isSelected
                        ? 'bg-gold/20 text-champagne shadow-[inset_0_0_0_1px_rgba(var(--color-accent-gold),0.45)]'
                        : 'text-muted hover:text-ivory'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Language Switcher */}
          <div className="mb-2 flex items-center justify-between border-b border-gold/15 pb-3 sm:hidden">
            <span
              data-i18n="nav.languageSwitcherAria"
              className="text-[11px] uppercase tracking-[0.16em] text-muted"
            >
              {dictionary.nav.languageSwitcherAria}
            </span>
            <div
              role="group"
              aria-label={dictionary.nav.languageSwitcherAria}
              className="inline-flex items-center rounded-full border border-gold/30 bg-charcoal p-0.5"
            >
              {LOCALE_OPTIONS.map((opt) => {
                const isSelected = locale === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    lang={opt.code}
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    aria-pressed={isSelected}
                    onClick={() => setLocale(opt.code)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] transition-all ${
                      isSelected
                        ? 'bg-gold/20 text-champagne shadow-[inset_0_0_0_1px_rgba(var(--color-accent-gold),0.45)]'
                        : 'text-muted hover:text-ivory'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {navLinks.map((link) => {
            const routeKey = link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                data-i18n={`nav.${routeKey}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between border-b border-gold/10 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory/90 transition-colors hover:text-champagne"
              >
                <span>{link.label}</span>
                <span className="text-gold/60">→</span>
              </a>
            );
          })}

          <div className="mt-4 flex flex-col gap-2.5 sm:hidden">
            <button
              type="button"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={handleMobileMyBookingClick}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 bg-charcoal py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              <BookmarkCheck className="h-4 w-4 text-gold" aria-hidden="true" />
              <span data-i18n="nav.myBooking">{dictionary.nav.myBooking}</span>
              {hasActiveReservation && (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-gold"
                />
              )}
            </button>

            <button
              type="button"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={handleMobileBookClick}
              className="metallic-gold-btn flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs uppercase tracking-[0.18em]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span data-i18n="nav.bookYourSanctuary">
                {dictionary.nav.bookYourSanctuary}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
