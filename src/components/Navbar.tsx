import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { NAV_LINKS } from '../data/hotelData';

interface NavbarProps {
  readonly onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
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
  const bgAlpha = (0.38 + scrollProgress * 0.52).toFixed(2);
  const borderAlpha = (0.12 + scrollProgress * 0.26).toFixed(2);

  const handleMobileBookClick = (): void => {
    setIsMobileMenuOpen(false);
    onOpenBooking();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        isScrolled ? 'shadow-[0_12px_40px_rgba(0,0,0,0.65)]' : ''
      }`}
      style={{
        backgroundColor: `rgba(10, 10, 12, ${bgAlpha})`,
        backdropFilter: `blur(${Math.round(12 + scrollProgress * 10)}px)`,
        WebkitBackdropFilter: `blur(${Math.round(12 + scrollProgress * 10)}px)`,
        borderBottom: `1px solid rgba(212, 175, 55, ${borderAlpha})`,
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="font-serif text-xl tracking-[0.26em] text-ivory sm:text-2xl">
            HOTEL{' '}
            <span className="metallic-gold-text font-semibold transition-transform duration-300 group-hover:scale-110 inline-block">
              +
            </span>
          </span>
          <span className="hidden border-l border-gold/25 pl-3 text-[10px] uppercase tracking-[0.28em] text-muted lg:inline-block">
            Zurich Sanctuary
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-xs font-medium uppercase tracking-[0.22em] text-ivory/80 transition-colors duration-300 hover:text-champagne"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-champagne to-transparent transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="metallic-gold-btn hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-charcoal/80 text-ivory transition-colors hover:border-champagne hover:text-champagne md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isMobileMenuOpen}
        className={`overflow-hidden transition-all duration-500 ease-out md:hidden ${
          isMobileMenuOpen
            ? 'max-h-96 border-t border-gold/20 opacity-100'
            : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="flex flex-col gap-1 bg-obsidian/95 px-6 py-6 backdrop-blur-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between border-b border-white/5 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory/90 transition-colors hover:text-champagne"
            >
              <span>{link.label}</span>
              <span className="text-gold/60">→</span>
            </a>
          ))}
          <button
            type="button"
            tabIndex={isMobileMenuOpen ? 0 : -1}
            onClick={handleMobileBookClick}
            className="metallic-gold-btn mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs uppercase tracking-[0.2em]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book Your Sanctuary</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
