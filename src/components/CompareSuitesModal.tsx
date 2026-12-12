import { useEffect } from 'react';
import { Check, Columns3, Sparkles, Users, X } from 'lucide-react';
import { useCurrency } from '../hooks/useCurrency';
import { useLanguage } from '../hooks/useLanguage';

interface CompareSuitesModalProps {
  readonly requestedGuests: number;
  readonly onSelectSuite: (suiteId: string) => void;
  readonly onClose: () => void;
}

export function CompareSuitesModal({
  requestedGuests,
  onSelectSuite,
  onClose,
}: CompareSuitesModalProps) {
  const { dictionary, suites } = useLanguage();
  const { formatPrice } = useCurrency();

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

  const handleChooseSuite = (suiteId: string): void => {
    onClose();
    onSelectSuite(suiteId);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-suites-title"
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-animate-in luxury-scrollbar relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-gold/35 bg-charcoal shadow-obsidian"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-gold/20 bg-charcoal/95 px-6 py-5 backdrop-blur-lg sm:px-8">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
              <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dictionary.compareModal.eyebrow}</span>
            </p>
            <h2
              id="compare-suites-title"
              className="mt-1 font-serif text-xl font-medium text-ivory sm:text-2xl"
            >
              {dictionary.compareModal.title}
            </h2>
            <p className="mt-1 text-xs font-light text-muted">
              {dictionary.compareModal.subtitle}
            </p>
          </div>

          <button
            type="button"
            aria-label={dictionary.compareModal.closeAria}
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/80 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="luxury-scrollbar overflow-x-auto p-6 sm:p-8">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gold/25">
                <th className="w-44 pb-5 pr-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {dictionary.compareModal.featureColumn}
                </th>
                {suites.map((suite) => {
                  const isEligible = requestedGuests <= suite.maxGuests;
                  return (
                    <th key={suite.id} className="pb-5 px-3 align-top">
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                        {suite.floor}
                      </p>
                      <p className="mt-1 font-serif text-lg font-medium text-ivory">
                        {suite.name}
                      </p>
                      <span
                        className={`mt-2 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${
                          isEligible
                            ? 'border-gold/40 bg-gold/10 text-champagne'
                            : 'border-status-error/45 bg-obsidian text-status-error'
                        }`}
                      >
                        <Users className="h-3 w-3" aria-hidden="true" />
                        {isEligible
                          ? dictionary.compareModal.suitableForSearch.replace(
                              '{guests}',
                              dictionary.grammar.formatGuests(requestedGuests)
                            )
                          : dictionary.compareModal.exceedsSearch.replace(
                              '{max}',
                              String(suite.maxGuests)
                            )}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-gold/15 text-sm">
              {/* Nightly Rate */}
              <tr>
                <th className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {dictionary.compareModal.nightlyRate}
                </th>
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 py-4">
                    <span className="font-serif text-xl font-semibold metallic-gold-text">
                      {formatPrice(suite.pricePerNight)}
                    </span>
                    <span className="ml-1.5 text-[11px] text-muted">
                      / {dictionary.suites.perNight}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Area */}
              <tr>
                <th className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {dictionary.compareModal.area}
                </th>
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 py-4 text-ivory/90">
                    {suite.sizeSqm} {dictionary.suites.sqmUnit} ·{' '}
                    <span className="text-muted">
                      {suite.sizeSqft} {dictionary.suites.sqftUnit}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Bed Configuration */}
              <tr>
                <th className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {dictionary.compareModal.bedConfig}
                </th>
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 py-4 text-ivory/90">
                    {suite.bedType}
                  </td>
                ))}
              </tr>

              {/* View */}
              <tr>
                <th className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {dictionary.compareModal.view}
                </th>
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 py-4 text-ivory/90">
                    {suite.view}
                  </td>
                ))}
              </tr>

              {/* Terrace & Hot Spring Access */}
              <tr>
                <th className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {dictionary.compareModal.terraceAndThermal}
                </th>
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 py-4">
                    <div className="space-y-1.5 text-xs">
                      <p className="flex items-center gap-1.5 text-ivory/90">
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>
                          {suite.hasPrivateTerrace
                            ? dictionary.compareModal.privateTerrace
                            : dictionary.compareModal.privateBalcony}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5 text-champagne">
                        <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>
                          {suite.hasHotSpringAccess
                            ? `${dictionary.compareModal.hotSpringSuiteAccess} · ${dictionary.compareModal.included}`
                            : '—'}
                        </span>
                      </p>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Max Guests */}
              <tr>
                <th className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  {dictionary.compareModal.maxGuests}
                </th>
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 py-4 text-ivory/90">
                    {dictionary.grammar.formatGuests(suite.maxGuests)}
                  </td>
                ))}
              </tr>

              {/* Select CTA Row */}
              <tr>
                <th className="pt-6 pr-4" aria-hidden="true" />
                {suites.map((suite) => (
                  <td key={suite.id} className="px-3 pt-6 pb-2">
                    <button
                      type="button"
                      onClick={() => handleChooseSuite(suite.id)}
                      className="metallic-gold-btn inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[0.16em]"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{dictionary.compareModal.selectSuite}</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
