'use client';

import { Award } from 'lucide-react';
import { motion } from 'motion/react';
import { Fragment, useState } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import SectionHeader from '@/components/elements/section-header';
import { t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export type AwardItem = {
  id: string;
  title: string;
  org?: string;
  year: number;
  logo?: ResponsivePhoto;
};

// Verdict's "Our Awards" roster with Dolly's awards: hover or focus a row to
// show its logo in the panel (desktop) or below the row (mobile).
function AboutAwards({ lang, items }: { lang: Lang; items: AwardItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <section
      id="awards"
      className="section-padding bg-ivory-fade scroll-mt-24 overflow-x-clip"
    >
      <div className="container">
        <SectionHeader
          badge={t(lang, 'about.awards.badge')}
          heading={
            <span className="text-dt-navy">
              {t(lang, 'about.awards.title')}
            </span>
          }
          description={
            <span className="text-dt-graphite">
              {t(lang, 'about.awards.description')}
            </span>
          }
          mark={
            <Award
              aria-hidden
              className="text-dt-gold size-10"
              strokeWidth={1}
            />
          }
        />
      </div>

      <div className="container mt-12 md:mt-16 lg:mt-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_2.6fr] md:gap-16">
          <div className="sticky top-28 hidden self-start md:block">
            <div className="ring-dt-gold/30 relative aspect-square w-full overflow-hidden rounded-xl bg-white ring-1">
              {items.map((item, i) => (
                <div
                  key={item.id}
                  aria-hidden={active !== i}
                  className={cn(
                    'absolute inset-0 transition-[opacity,transform] duration-300 ease-out',
                    active === i
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-2 opacity-0',
                  )}
                >
                  <LogoPanel item={item} />
                </div>
              ))}
            </div>
          </div>

          <ol className="flex flex-col">
            {items.map((item, i) => (
              <Fragment key={item.id}>
                {i > 0 && (
                  <div
                    aria-hidden
                    className={cn(
                      'mx-3 h-px transition-opacity duration-300',
                      active === i || active === i - 1
                        ? 'bg-transparent'
                        : 'bg-dt-navy/10',
                    )}
                  />
                )}
                <li className="relative isolate">
                  {active === i && (
                    <motion.span
                      aria-hidden
                      layoutId="about-awards-roster-bg"
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="bg-navy-gradient absolute inset-0 -z-10 rounded-lg"
                    />
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className="relative grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 rounded-lg px-4 py-5 text-left md:grid-cols-[3rem_minmax(0,1fr)_auto] md:gap-6 md:px-6 md:py-6"
                  >
                    <span
                      className={cn(
                        'text-lg tabular-nums transition-colors duration-300 md:text-xl',
                        active === i ? 'text-dt-silver' : 'text-dt-gold-text',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <span>
                      <span
                        className={cn(
                          'block text-lg leading-snug tracking-tight transition-colors duration-300 md:text-xl',
                          active === i ? 'text-dt-ivory' : 'text-dt-navy',
                        )}
                      >
                        {item.title}
                      </span>
                      {item.org && (
                        <span
                          className={cn(
                            'mt-1 block font-mono text-[0.625rem] tracking-[0.2em] uppercase transition-colors duration-300',
                            active === i
                              ? 'text-dt-silver'
                              : 'text-dt-graphite',
                          )}
                        >
                          {item.org}
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-lg tabular-nums transition-colors duration-300 md:text-xl',
                        active === i ? 'text-dt-gold' : 'text-dt-graphite',
                      )}
                    >
                      {item.year}
                    </span>
                  </button>

                  {active === i && (
                    <div className="animate-in fade-in slide-in-from-bottom-2 px-4 pb-4 duration-300 ease-out md:hidden">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-white">
                        <LogoPanel item={item} />
                      </div>
                    </div>
                  )}
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// Logos come in every shape, so they sit contained on white with the year
// in gold; awards without a logo get a navy placeholder with an award icon.
function LogoPanel({ item }: { item: AwardItem }) {
  if (!item.logo) {
    return (
      <div className="bg-navy-gradient grid size-full place-items-center p-8 text-center">
        <div>
          <Award
            aria-hidden
            className="text-dt-gold mx-auto size-14"
            strokeWidth={1}
          />
          <p className="text-gold-gradient mt-6 text-xl leading-snug font-light tracking-tight">
            {item.title}
          </p>
          <p className="text-dt-silver mt-3 font-mono text-xs tracking-[0.2em]">
            {item.year}
          </p>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="absolute inset-x-8 top-8 bottom-20">
        <ResponsivePicture
          photo={item.logo}
          sizes="(min-width: 768px) 360px, 90vw"
          className="object-contain"
        />
      </div>
      <div className="border-dt-gold/30 absolute inset-x-8 bottom-6 flex items-center justify-between border-t pt-4 font-mono text-[0.625rem] tracking-[0.2em] uppercase">
        <span className="text-dt-graphite truncate pr-4">{item.org}</span>
        <span className="text-dt-gold-text">{item.year}</span>
      </div>
    </>
  );
}

export default AboutAwards;
