import { MapPin, MoveUpRight } from 'lucide-react';

import SectionHeader from '@/components/elements/section-header';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';

type Market = (typeof site.markets)[number];

// Cities per state, in the order of site.markets.
const STATES: {
  key: 'florida' | 'kentucky';
  code: string;
  cities: Market[];
}[] = [
  {
    key: 'florida',
    code: 'FL',
    cities: site.markets.filter((city) => city !== 'Louisville'),
  },
  { key: 'kentucky', code: 'KY', cities: ['Louisville'] },
];

const officeCities: string[] = site.contact.offices.map(
  (office) => office.city,
);

// Replaces Verdict's "Case studies" folio list: the six markets from the current
// site as a large index grouped by state. Each city opens the contact form below
// until its area guide exists.
function HomeMarkets({ lang }: { lang: Lang }) {
  let index = 0;

  return (
    <section className="section-padding bg-card">
      <div className="container">
        <SectionHeader
          badge={t(lang, 'home.markets.badge')}
          heading={
            <span className="text-dt-navy">
              {t(lang, 'home.markets.title')}
            </span>
          }
          description={
            <span className="text-dt-graphite">
              {t(lang, 'home.markets.description')}
            </span>
          }
          mark={
            <MapPin
              aria-hidden
              className="text-dt-gold size-10"
              strokeWidth={1}
            />
          }
        />

        <div className="mt-12 space-y-12 md:mt-16 md:space-y-16 lg:mt-20">
          {STATES.map((state) => (
            <div
              key={state.key}
              className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2.6fr] md:gap-16"
            >
              <div className="md:sticky md:top-28 md:self-start">
                <p
                  aria-hidden
                  className="text-dt-gold/50 text-7xl leading-none font-light tracking-tight md:text-8xl"
                >
                  {state.code}
                </p>
                <h3 className="text-dt-gold-text mt-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
                  {t(lang, `contactPage.offices.state.${state.key}` as UiKey)}
                </h3>
              </div>

              <ul className="border-dt-navy/10 border-t">
                {state.cities.map((city) => {
                  index += 1;
                  return (
                    <CityRow key={city} lang={lang} city={city} index={index} />
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CityRow({
  lang,
  city,
  index,
}: {
  lang: Lang;
  city: Market;
  index: number;
}) {
  const hasOffice = officeCities.includes(city);

  return (
    <li className="border-dt-navy/10 border-b">
      <a
        href="#contact"
        aria-label={t(lang, 'home.markets.cta').replace('{city}', city)}
        className="group/city focus-visible:ring-dt-gold/60 relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 outline-none focus-visible:ring-2 md:gap-x-8 md:py-8"
      >
        <span
          aria-hidden
          className="bg-dt-gold absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover/city:scale-x-100"
        />
        <span className="text-dt-graphite font-mono text-xs tracking-widest">
          {String(index).padStart(2, '0')}
        </span>
        <span className="min-w-0">
          <span className="text-dt-navy group-hover/city:text-dt-gold-text flex flex-wrap items-center gap-x-4 gap-y-2 text-4xl leading-none font-light tracking-tight transition-[color,transform] duration-300 group-hover/city:translate-x-1 md:text-6xl">
            {city}
            {hasOffice && (
              <span className="border-dt-gold/50 text-dt-gold-text inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.5625rem] tracking-[0.2em] uppercase">
                <MapPin aria-hidden className="size-3" strokeWidth={1.5} />
                {t(lang, 'home.markets.office')}
              </span>
            )}
          </span>
          <span className="text-dt-graphite mt-3 block text-sm md:text-base">
            {t(lang, `home.markets.city.${city.toLowerCase()}` as UiKey)}
          </span>
        </span>
        <span
          aria-hidden
          className="ring-dt-gold/40 text-dt-gold-text group-hover/city:text-dt-navy grid size-10 place-items-center rounded-full ring-1 transition-colors duration-300 group-hover/city:bg-[image:var(--dt-gold-gradient)] md:size-12"
        >
          <MoveUpRight
            className="size-4 transition-transform group-hover/city:translate-x-0.5 group-hover/city:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </span>
      </a>
    </li>
  );
}

export default HomeMarkets;
