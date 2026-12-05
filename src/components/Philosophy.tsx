import { Award, ShieldCheck, Sparkles } from 'lucide-react';
import { PHILOSOPHY_METRICS } from '../data/hotelData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const METRIC_ICONS = {
  butler: ShieldCheck,
  dining: Award,
  thermal: Sparkles,
} as const;

export function Philosophy() {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const cardsReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="relative border-t border-gold/15 bg-obsidian py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Intro */}
        <div
          ref={headerReveal.ref}
          className={`reveal-base grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end ${
            headerReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              The Hotel + Philosophy
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-ivory sm:text-5xl">
              Architectural Privacy,{' '}
              <span className="italic metallic-gold-text">
                Curated Thermal Stillness.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm font-light leading-relaxed text-muted sm:text-base">
              Conceived as a private monolith of brushed bronze, volcanic
              basalt, and acoustic calm, HOTEL + eliminates the noise of
              conventional luxury. Every arrival is choreographed through
              private subterranean portals, unhurried time, and restorative
              elemental rituals.
            </p>
          </div>
        </div>

        <div className="gold-hairline my-14" />

        {/* Luxury Metrics */}
        <div
          ref={cardsReveal.ref}
          className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8"
        >
          {PHILOSOPHY_METRICS.map((item, index) => {
            const IconComponent =
              METRIC_ICONS[item.id as keyof typeof METRIC_ICONS] ?? Sparkles;
            const delayClass =
              index === 0
                ? 'reveal-delay-1'
                : index === 1
                  ? 'reveal-delay-2'
                  : 'reveal-delay-3';

            return (
              <article
                key={item.id}
                className={`luxury-card reveal-base rounded-2xl p-8 ${delayClass} ${
                  cardsReveal.isVisible ? 'reveal-visible' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
                    {item.eyebrow}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-obsidian text-gold">
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-8">
                  <p className="font-serif text-3xl font-semibold metallic-gold-text">
                    {item.metric}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm font-light leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
