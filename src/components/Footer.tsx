import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../hooks/useToast';
import { CURRENT_YEAR } from '../utils/booking';

interface FooterProps {
  readonly onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  const { dictionary, navLinks, contactPhone, contactEmail } = useLanguage();
  const { showToast } = useToast();
  const [dispatchEmail, setDispatchEmail] = useState<string>('');
  const [hasDispatchError, setHasDispatchError] = useState<boolean>(false);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const handleDispatchSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const trimmed = dispatchEmail.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setHasDispatchError(true);
      return;
    }

    setHasDispatchError(false);
    setIsSubscribed(true);
    setDispatchEmail('');
    showToast({
      title: dictionary.toasts.dispatchSubscribedTitle,
      message: dictionary.toasts.dispatchSubscribedBody,
      type: 'success',
    });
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
            <p
              data-i18n="footer.brandDescription"
              className="mt-4 max-w-sm text-sm font-light leading-relaxed text-muted"
            >
              {dictionary.footer.brandDescription}
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:text-ivory"
            >
              <span data-i18n="footer.requestPrivateResidence">
                {dictionary.footer.requestPrivateResidence}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Concierge Details */}
          <div className="lg:col-span-3">
            <p
              data-i18n="footer.conciergeHeading"
              className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold"
            >
              {dictionary.footer.conciergeHeading}
            </p>
            <ul className="mt-5 space-y-4 text-sm font-light text-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <span data-i18n="footer.addressLine1">
                    {dictionary.footer.addressLine1}
                  </span>
                  <br />
                  <span data-i18n="footer.addressLine2">
                    {dictionary.footer.addressLine2}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-ivory"
                >
                  {contactPhone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${contactEmail}`}
                  className="transition-colors hover:text-ivory"
                >
                  {contactEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <p
              data-i18n="footer.sanctuaryHeading"
              className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold"
            >
              {dictionary.footer.sanctuaryHeading}
            </p>
            <ul className="mt-5 space-y-3 text-sm font-light text-muted">
              {navLinks.map((link) => {
                const routeKey = link.href.replace('#', '');
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-i18n={`nav.${routeKey}`}
                      className="transition-colors hover:text-champagne"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Private Dispatch */}
          <div className="lg:col-span-3">
            <p
              data-i18n="footer.dispatchHeading"
              className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold"
            >
              {dictionary.footer.dispatchHeading}
            </p>
            <p
              data-i18n="footer.dispatchDescription"
              className="mt-4 text-sm font-light leading-relaxed text-muted"
            >
              {dictionary.footer.dispatchDescription}
            </p>

            {isSubscribed ? (
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-gold/40 bg-charcoal px-4 py-3 text-xs text-champagne">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span data-i18n="footer.dispatchSuccess">
                  {dictionary.footer.dispatchSuccess}
                </span>
              </div>
            ) : (
              <form onSubmit={handleDispatchSubmit} noValidate className="mt-5">
                <div className="flex overflow-hidden rounded-full border border-gold/30 bg-charcoal focus-within:border-champagne">
                  <input
                    type="email"
                    aria-label={dictionary.footer.dispatchInputAria}
                    data-i18n-aria="footer.dispatchInputAria"
                    placeholder={dictionary.footer.dispatchPlaceholder}
                    data-i18n-placeholder="footer.dispatchPlaceholder"
                    value={dispatchEmail}
                    onChange={(e) => {
                      setDispatchEmail(e.target.value);
                      setHasDispatchError(false);
                    }}
                    className="w-full min-w-0 bg-transparent px-4 py-2.5 text-xs text-ivory placeholder:text-muted/65 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label={dictionary.footer.dispatchSubmitAria}
                    data-i18n-aria="footer.dispatchSubmitAria"
                    data-i18n="footer.joinButton"
                    className="metallic-gold-btn shrink-0 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em]"
                  >
                    {dictionary.footer.joinButton}
                  </button>
                </div>
                {hasDispatchError && (
                  <p
                    data-i18n="footer.dispatchError"
                    className="mt-2 text-xs text-status-error"
                  >
                    {dictionary.footer.dispatchError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="gold-hairline mt-16 mb-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row">
          <p>
            © {CURRENT_YEAR}{' '}
            <span data-i18n="footer.copyrightSuffix">
              {dictionary.footer.copyrightSuffix}
            </span>
          </p>
          <p
            data-i18n="footer.checkInTime"
            className="text-[10px] uppercase tracking-[0.18em]"
          >
            {dictionary.footer.checkInTime}
          </p>
        </div>
      </div>
    </footer>
  );
}
