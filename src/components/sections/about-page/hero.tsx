'use client';

import { MotionConfig, motion } from 'motion/react';

import { site } from '@/data/site';
import { t, type Lang } from '@/i18n';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const [florida, kentucky] = site.contact.offices;
const cityLabel = (office: typeof florida) => `${office.city}, ${office.state}`;

// Verdict's About hero (text only, same layout), in Dolly's palette.
// Adds a gold "route" from Tampa to Louisville that leads into the stats mosaic.
function AboutHero({ lang }: { lang: Lang }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-ivory-gradient relative overflow-hidden">
        <Watermark />
        <div className="hero-padding relative container">
          <div className="grid items-end gap-10 lg:grid-cols-[1.8fr_1fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT }}
            >
              <div className="text-dt-gold-text flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
                <span aria-hidden className="bg-dt-gold h-px w-8" />
                {t(lang, 'about.hero.eyebrow')}
              </div>
              <h1 className="text-dt-navy mt-8 text-5xl leading-[0.95] font-light tracking-tight text-balance md:text-7xl lg:text-8xl">
                {t(lang, 'about.hero.titleLead')}{' '}
                <span className="text-dt-gold-text md:block">
                  {t(lang, 'about.hero.titleEmphasis')}
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.15 }}
              className="max-w-md"
            >
              <p className="text-dt-graphite text-base leading-relaxed md:text-lg">
                {t(lang, 'about.hero.subtitle').replace('{name}', site.name)}
              </p>
              <p className="text-dt-navy/80 mt-6 font-mono text-[0.6875rem] tracking-[0.2em] uppercase">
                {t(lang, 'about.hero.credentials')}{' '}
                {site.licenses.mortgage.originatorNmls}
              </p>
            </motion.div>
          </div>

          <Route lang={lang} />
        </div>
      </section>
    </MotionConfig>
  );
}

// Faint TD monogram behind the subtitle; fills the empty right side on desktop.
function Watermark() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 0.1, scale: 1 }}
      transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.3 }}
      className="pointer-events-none absolute top-[14%] right-[-3%] hidden aspect-[97.8/100] h-[78%] bg-[image:var(--dt-gold-gradient)] [mask:url(/logo/dolly-torres-mark-currentcolor.svg)_center/contain_no-repeat] lg:block"
    />
  );
}

function Route({ lang }: { lang: Lang }) {
  return (
    <div
      aria-hidden
      className="text-dt-graphite mt-16 flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase md:mt-24 md:gap-4"
    >
      <span className="shrink-0">{cityLabel(florida)}</span>
      <RouteLine delay={0.5} />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="text-dt-gold-text hidden shrink-0 sm:inline"
      >
        {t(lang, 'about.hero.since')}
      </motion.span>
      <RouteLine delay={1.1} className="hidden sm:flex" />
      <span className="shrink-0">{cityLabel(kentucky)}</span>
    </div>
  );
}

function RouteLine({
  delay,
  className = 'flex',
}: {
  delay: number;
  className?: string;
}) {
  return (
    <span className={`${className} flex-1 items-center`}>
      <span className="bg-dt-gold size-1.5 shrink-0 rounded-full" />
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay }}
        className="bg-dt-gold h-px flex-1 origin-left"
      />
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: delay + 0.85 }}
        className="bg-dt-gold size-1.5 shrink-0 rounded-full"
      />
    </span>
  );
}

export default AboutHero;
