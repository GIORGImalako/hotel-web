import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL_CONTACT, NAV_LINKS } from '../data/hotelData';
import { CURRENT_YEAR } from '../utils/booking';

interface FooterProps {
  readonly onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  const [dispatchEmail, setDispatchEmail] = useState<string>('');
  const [dispatchError, setDispatchError] = useState<string | null>(null);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const handleDispatchSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = dispatchEmail.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setDispatchError('Please enter a valid email address.');
      return;
    }

    setDispatchError(null);
    setIsSubscribed(true);
    setDispatchEmail('');
  };

  return (
    <footer
      id="contact"
      className="border-t border-gold/20 bg-obsidian pt-20 pb-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-block font-serif text-2xl tracking-[0.26em] text-ivory"
            >
              HOTEL <span className="metallic-gold-text font-semibold">+</span>
            </a>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-muted">
              {HOTEL_CONTACT.tagline} A secluded five-star sanctuary of obsidian
              stone, geothermal thermal baths, and Michelin dining above Lake
              Zurich.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-champagne transition-colors hover:text-ivory"
            >
              <span>Request Private Residence</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Concierge Details */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              24/7 Concierge
            </p>
            <ul className="mt-5 space-y-4 text-sm font-light text-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {HOTEL_CONTACT.addressLine1}
                  <br />
                  {HOTEL_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`tel:${HOTEL_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-ivory"
                >
                  {HOTEL_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${HOTEL_CONTACT.email}`}
                  className="transition-colors hover:text-ivory"
                >
                  {HOTEL_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Sanctuary
            </p>
            <ul className="mt-5 space-y-3 text-sm font-light text-muted">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Private Dispatch */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Private Dispatch
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-muted">
              Receive seasonal salon invitations, Michelin guest-chef residencies,
              and private penthouse releases.
            </p>

            {isSubscribed ? (
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-gold/40 bg-charcoal px-4 py-3 text-xs text-champagne">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Added to the HOTEL + Private Dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleDispatchSubmit} noValidate className="mt-5">
                <div className="flex overflow-hidden rounded-full border border-gold/30 bg-charcoal focus-within:border-champagne">
                  <input
                    type="email"
                    aria-label="Email for private dispatch"
                    placeholder="Private email address"
                    value={dispatchEmail}
                    onChange={(e) => {
                      setDispatchEmail(e.target.value);
                      setDispatchError(null);
                    }}
                    className="w-full bg-transparent px-4 py-2.5 text-xs text-ivory placeholder:text-muted/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Private Dispatch"
                    className="metallic-gold-btn px-4 py-2.5 text-[11px] uppercase tracking-[0.16em]"
                  >
                    Join
                  </button>
                </div>
                {dispatchError && (
                  <p className="mt-2 text-xs text-amber-400">{dispatchError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="gold-hairline mt-16 mb-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row">
          <p>© {CURRENT_YEAR} HOTEL + Sanctuary Holdings. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em] text-[10px]">
            {HOTEL_CONTACT.checkInTime}
          </p>
        </div>
      </div>
    </footer>
  );
}
