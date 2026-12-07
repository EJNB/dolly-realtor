import { House, Landmark, MoveRight, MoveUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { Badge } from '@/components/ui/badge';
import { routePath } from '@/data/routes';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';

// Bullet keys per card: the mortgage card also lists reverse mortgages.
const POINTS = {
  realEstate: ['point1', 'point2', 'point3'],
  mortgage: ['point1', 'point2', 'point3', 'point4'],
} as const;

// Verdict's "About Us" block as Dolly's short introduction: her pitch, a navy
// card with her photo and, where Verdict had figures and review ratings, her
// "two in one": real estate and mortgage side by side, each with its licenses
// (the hero strip already shows the figures).
function HomeIntro({ lang, photo }: { lang: Lang; photo: ResponsivePhoto }) {
  const { realEstate, mortgage } = site.licenses;

  return (
    <section className="section-padding bg-card">
      <div className="container space-y-12 md:space-y-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_2.6fr] md:gap-16">
          <div>
            <Badge variant="outline" size="lg">
              <span className="bg-dt-gold size-1 rounded-full" />
              {t(lang, 'home.intro.badge')}
              <span className="bg-dt-gold size-1 rounded-full" />
            </Badge>
          </div>
          <div>
            <h2 className="text-dt-navy text-4xl leading-[1.1] font-light tracking-tight md:text-5xl lg:text-6xl">
              {t(lang, 'home.intro.title')}
            </h2>
            <p className="text-dt-graphite mt-8 max-w-3xl text-base md:text-lg">
              {t(lang, 'home.intro.body').replace('{name}', site.name)}
            </p>
            <a
              href={routePath('about', lang)}
              className="group/more text-dt-navy mt-10 inline-flex items-center gap-2 text-sm tracking-tight"
            >
              <span className="border-dt-gold border-b pb-0.5">
                {t(lang, 'home.intro.more')}
              </span>
              <MoveRight
                aria-hidden
                className="text-dt-gold-text size-4 transition-transform group-hover/more:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_2.6fr] md:gap-16">
          {/* Her photo fills the card; a soft navy rises only through the
              bottom third, under the text. */}
          <div className="relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl text-white md:aspect-auto md:min-h-[26rem]">
            <ResponsivePicture
              photo={photo}
              sizes="(min-width: 768px) 28vw, 100vw"
              className="-z-10"
            />
            <div
              aria-hidden
              className="from-dt-navy/70 via-dt-navy/40 absolute inset-0 -z-10 bg-linear-to-t via-15% to-transparent to-32%"
            />
            <div
              aria-hidden
              className="from-dt-navy/40 absolute inset-0 -z-10 bg-linear-to-t to-transparent to-50%"
            />
            <div className="flex items-end justify-between gap-4 p-5 md:p-6">
              <div>
                <p className="text-gold-gradient text-base leading-snug font-medium md:text-lg">
                  {t(lang, 'home.intro.cardTitle')}
                </p>
                <p className="text-dt-silver-bright mt-1 text-sm">
                  {t(lang, 'about.story.licensed')}
                </p>
              </div>
              <a
                href="#testimonials"
                aria-label={t(lang, 'home.intro.cardCta')}
                title={t(lang, 'home.intro.cardCta')}
                className="text-dt-navy grid size-11 shrink-0 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] transition hover:brightness-105"
              >
                <MoveUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <Pillar
              lang={lang}
              area="realEstate"
              icon={House}
              company={realEstate.company}
              states={realEstate.states}
              numbers={[
                `FL ${realEstate.floridaBrokerLicense}`,
                `FL ${realEstate.floridaCorporationLicense}`,
                `KY ${realEstate.kentuckyLicense}`,
                `NRDS ${realEstate.nrdsId}`,
              ]}
            />
            <Pillar
              lang={lang}
              area="mortgage"
              icon={Landmark}
              company={mortgage.company}
              states={mortgage.states}
              numbers={[
                `NMLS ${mortgage.originatorNmls}`,
                `${t(lang, 'license.companyNmls')} ${mortgage.companyNmls}`,
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillar({
  lang,
  area,
  icon: Icon,
  company,
  states,
  numbers,
}: {
  lang: Lang;
  area: 'realEstate' | 'mortgage';
  icon: LucideIcon;
  company: string;
  states: readonly string[];
  numbers: string[];
}) {
  const statesKey: UiKey =
    area === 'realEstate'
      ? 'license.realEstateStates'
      : 'license.mortgageStates';
  const stateList = new Intl.ListFormat(lang, { type: 'conjunction' }).format(
    states,
  );

  return (
    <article className="bg-ivory-gradient border-dt-silver/60 relative flex flex-col overflow-hidden rounded-xl border p-6 md:p-8">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 bg-[image:var(--dt-gold-gradient)]"
      />
      <div className="flex items-center gap-3">
        <span className="bg-navy-gradient grid size-10 place-items-center rounded-full">
          <Icon aria-hidden className="text-dt-gold size-4" strokeWidth={1.5} />
        </span>
        <p className="text-dt-gold-text font-mono text-[0.625rem] tracking-[0.2em] uppercase">
          {t(lang, `home.intro.${area}.eyebrow` as UiKey)}
        </p>
      </div>
      <h3 className="text-dt-navy mt-6 text-2xl font-light tracking-tight md:text-3xl">
        {company}
      </h3>
      <p className="text-dt-graphite mt-3 text-sm leading-relaxed md:text-base">
        {t(lang, `home.intro.${area}.body` as UiKey)}
      </p>
      <ul className="text-dt-navy mt-6 space-y-2.5 text-sm">
        {POINTS[area].map((point) => (
          <li key={point} className="flex items-center gap-3">
            <span
              aria-hidden
              className="bg-dt-gold size-1.5 shrink-0 rounded-full"
            />
            {t(lang, `home.intro.${area}.${point}` as UiKey)}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <div className="border-dt-gold/30 border-t pt-5">
          <p className="text-dt-graphite text-xs leading-relaxed">
            {numbers.join(' · ')}
          </p>
          <p className="text-dt-graphite mt-1 text-xs leading-relaxed">
            {t(lang, statesKey)} {stateList}.
          </p>
        </div>
      </div>
    </article>
  );
}

export default HomeIntro;
