'use client';

import { Gem, MoveRight, MoveUpRight } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { Button } from '@/components/ui/button';
import { routePath } from '@/data/routes';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const POINTS: UiKey[] = [
  'home.hero.point1',
  'home.hero.point2',
  'home.hero.point3',
];

const STATS: { value: UiKey; label: UiKey }[] = [
  {
    value: 'about.stats.experience.value',
    label: 'home.hero.stat.experience',
  },
  { value: 'about.stats.markets.value', label: 'home.hero.stat.markets' },
  { value: 'about.stats.awards.value', label: 'home.hero.stat.awards' },
  { value: 'about.stats.reviews.value', label: 'home.hero.stat.reviews' },
];

// Verdict's hero on Dolly's navy: her portrait on the right (its dark, gold-paneled
// wall melts into the navy), gold title, the buy/sell CTAs from the current site
// and a trust strip with real closing photos and her numbers.
function HomeHero({
  lang,
  photo,
  clients,
}: {
  lang: Lang;
  photo: ResponsivePhoto;
  clients: ResponsivePhoto[];
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="dark relative isolate flex min-h-[max(100svh,800px)] flex-col overflow-hidden bg-neutral-950 text-white">
        {/* Verdict's hero background: a wide photo of Dolly in her office. Its
            black, gold-paneled wall stays visible; a neutral black (the wall's own
            tone, not navy) darkens the left side and the bottom so the text
            reads, and the photo runs under the trust strip. */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
          className="absolute inset-0 -z-10"
        >
          <ResponsivePicture photo={photo} sizes="100vw" eager />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 hidden bg-linear-to-r from-black/70 via-black/30 via-35% to-transparent to-60% md:block"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-black/50 md:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-black/50 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-[40%] bg-linear-to-b from-transparent via-black/40 via-55% to-black/80"
        />

        <div className="relative flex flex-1 flex-col">
          <div className="container flex flex-1 flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.1 }}
              className="hero-padding max-w-3xl"
            >
              <div className="text-dt-gold flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
                <span aria-hidden className="bg-dt-gold h-px w-8" />
                {t(lang, 'home.hero.eyebrow')}
              </div>

              <h1 className="mt-8 text-5xl leading-[1.02] font-light tracking-tight text-balance md:text-6xl lg:text-7xl">
                <span className="text-gold-gradient">
                  {t(lang, 'home.hero.titleLead')}
                </span>{' '}
                <span className="text-silver-gradient md:block">
                  {t(lang, 'home.hero.titleEmphasis')}
                </span>
              </h1>

              <ul className="text-dt-silver-bright mt-10 space-y-3 text-base md:text-lg">
                {POINTS.map((key) => (
                  <li key={key} className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="bg-dt-gold size-1.5 shrink-0 rounded-full"
                    />
                    {t(lang, key)}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="text-dt-navy bg-[image:var(--dt-gold-gradient)] hover:brightness-105"
                >
                  <a href={routePath('buyers', lang)}>
                    {t(lang, 'home.hero.buy')}
                    <MoveUpRight className="size-4" strokeWidth={1.5} />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="text-dt-navy bg-silver-bright-gradient hover:brightness-105"
                >
                  <a href={routePath('sellers', lang)}>
                    {t(lang, 'home.hero.sell')}
                    <MoveUpRight className="size-4" strokeWidth={1.5} />
                  </a>
                </Button>
              </div>

              <a
                href={routePath('vipList', lang)}
                className="group/vip text-dt-silver-bright mt-8 inline-flex items-center gap-2.5 text-sm tracking-tight"
              >
                <Gem
                  aria-hidden
                  className="text-dt-gold size-4"
                  strokeWidth={1.5}
                />
                <span className="group-hover/vip:border-dt-gold border-b border-white/30 pb-0.5 transition-colors">
                  {t(lang, 'home.hero.vip')}
                </span>
                <MoveRight
                  aria-hidden
                  className="text-dt-gold size-4 transition-transform group-hover/vip:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </motion.div>
          </div>
        </div>

        <TrustStrip lang={lang} clients={clients} />
      </section>
    </MotionConfig>
  );
}

function TrustStrip({
  lang,
  clients,
}: {
  lang: Lang;
  clients: ResponsivePhoto[];
}) {
  return (
    <div className="border-t border-white/10">
      <div className="container grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[1fr_2fr]">
        <div className="flex items-center gap-4">
          <ul className="flex -space-x-3">
            {clients.map((client) => (
              <li
                key={client.fallback}
                className="relative size-11 overflow-hidden rounded-full ring-2 ring-black/60"
              >
                <ResponsivePicture photo={client} sizes="44px" />
              </li>
            ))}
          </ul>
          <p className="text-base leading-snug">
            <span className="text-gold-gradient font-medium">
              {t(lang, 'home.hero.trustLead')}
            </span>
            <span className="text-dt-silver block text-sm">
              {t(lang, 'home.hero.trustBody')}
            </span>
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-y-8 text-center sm:grid-cols-4 lg:w-fit lg:justify-self-end">
          {STATS.map((s, i) => (
            <li
              key={s.label}
              className="relative px-4 sm:px-5 md:px-7 lg:px-6 xl:px-9"
            >
              {i > 0 && (
                <span
                  aria-hidden
                  className={cn(
                    'via-dt-gold/60 pointer-events-none absolute inset-y-0 left-0 w-px bg-linear-to-b from-transparent from-15% via-50% to-transparent to-85%',
                    // On mobile the stats wrap 2×2: no line before the third.
                    i === 2 && 'max-sm:hidden',
                  )}
                />
              )}
              <p className="text-gold-gradient text-4xl font-light tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
                {t(lang, s.value)}
              </p>
              <p className="text-dt-silver mt-2 text-xs sm:mt-3 sm:text-sm">
                {t(lang, s.label)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HomeHero;
