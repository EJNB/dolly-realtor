'use client';

import { Maximize2, MoveUpRight, Quote, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { useState } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import SectionHeader from '@/components/elements/section-header';
import {
  Dialog,
  DialogClose,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';
import { site } from '@/data/site';
import { testimonials, type Testimonial } from '@/data/testimonials';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

const googleProfile = site.social.find((s) => s.network === 'google');

export type Scene = { photo: ResponsivePhoto; caption: string };

type Stat = {
  value: UiKey;
  label: UiKey;
  sub: string;
  tone: 'gold' | 'navy' | 'ivory';
};

/*
 * Verdict's 5×3 wall (3 columns on mobile). The three quote tiles open the full
 * review; closing-day photos, Dolly's numbers and a Google link fill the rest,
 * with no empty tiles.
 */
type Cell =
  | { kind: 'quote'; index: number }
  | { kind: 'scene'; index: number }
  | { kind: 'stat'; index: number }
  | { kind: 'google' }
  | { kind: 'empty' };

const CELLS: Cell[] = [
  { kind: 'scene', index: 0 },
  { kind: 'quote', index: 0 },
  { kind: 'scene', index: 7 },
  { kind: 'stat', index: 0 },
  { kind: 'scene', index: 1 },
  { kind: 'stat', index: 1 },
  { kind: 'scene', index: 2 },
  { kind: 'quote', index: 1 },
  { kind: 'scene', index: 3 },
  { kind: 'scene', index: 6 },
  { kind: 'scene', index: 4 },
  { kind: 'google' },
  { kind: 'stat', index: 2 },
  { kind: 'quote', index: 2 },
  { kind: 'scene', index: 5 },
];

function HomeTestimonials({ lang, scenes }: { lang: Lang; scenes: Scene[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex !== null ? testimonials[activeIndex] : null;

  const stats: Stat[] = [
    {
      value: 'about.stats.experience.value',
      label: 'home.hero.stat.experience',
      sub: t(lang, 'about.hero.since'),
      tone: 'gold',
    },
    {
      value: 'about.stats.markets.value',
      label: 'home.hero.stat.markets',
      sub: 'Florida · Kentucky',
      tone: 'navy',
    },
    {
      value: 'about.stats.awards.value',
      label: 'home.hero.stat.awards',
      sub: t(lang, 'home.testimonials.awardsSub'),
      tone: 'ivory',
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="testimonials"
        className="section-padding bg-card overflow-hidden"
      >
        <div className="container">
          <SectionHeader
            badge={t(lang, 'home.testimonials.badge')}
            heading={
              <span className="text-dt-navy">
                {t(lang, 'home.testimonials.title')}
              </span>
            }
            description={
              <span className="text-dt-graphite">
                {t(lang, 'home.testimonials.description')}
              </span>
            }
            mark={
              <Quote
                aria-hidden
                className="text-dt-gold size-10"
                strokeWidth={1}
              />
            }
          />
        </div>

        <div className="container mt-12 md:mt-16 lg:mt-20">
          <div className="grid grid-cols-3 gap-2.5 md:grid-cols-5 md:gap-3">
            {CELLS.map((cell, i) => {
              const delay = (i % 5) * 0.04 + Math.floor(i / 5) * 0.06;
              if (cell.kind === 'quote') {
                return (
                  <QuoteTile
                    key={i}
                    lang={lang}
                    index={cell.index}
                    activeIndex={activeIndex}
                    onOpen={setActiveIndex}
                    tone={cell.index === 1 ? 'navy' : 'ivory'}
                    staggerDelay={delay}
                  />
                );
              }
              if (cell.kind === 'scene') {
                const scene = scenes[cell.index];
                return scene ? (
                  <SceneTile key={i} scene={scene} staggerDelay={delay} />
                ) : (
                  <EmptyCell key={i} />
                );
              }
              if (cell.kind === 'stat') {
                return (
                  <StatTile
                    key={i}
                    lang={lang}
                    stat={stats[cell.index]}
                    staggerDelay={delay}
                  />
                );
              }
              if (cell.kind === 'google' && googleProfile) {
                return <GoogleTile key={i} lang={lang} staggerDelay={delay} />;
              }
              return <EmptyCell key={i} />;
            })}
          </div>
        </div>

        <Dialog
          open={activeIndex !== null}
          onOpenChange={(open) => {
            if (!open) setActiveIndex(null);
          }}
        >
          <DialogPortal forceMount>
            <AnimatePresence>
              {active && activeIndex !== null && (
                <QuoteModal lang={lang} review={active} index={activeIndex} />
              )}
            </AnimatePresence>
          </DialogPortal>
        </Dialog>
      </section>
    </MotionConfig>
  );
}

/* ────────────────────  TILES  ──────────────────── */

const tileMotion = (staggerDelay: number) => ({
  initial: { opacity: 0, y: 6 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: 0.4, ease: EASE_OUT, delay: staggerDelay },
});

function AffordanceHint({ dark }: { dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute top-2 right-2 z-20 grid size-7 place-items-center rounded-full ring-1 backdrop-blur transition-transform duration-300 group-hover:scale-110',
        dark
          ? 'text-dt-gold bg-white/10 ring-white/15'
          : 'text-dt-navy ring-dt-navy/10 bg-white/80',
      )}
    >
      <Maximize2 className="size-3.5" strokeWidth={1.5} />
    </span>
  );
}

function QuoteTile({
  lang,
  index,
  activeIndex,
  onOpen,
  tone,
  staggerDelay,
}: {
  lang: Lang;
  index: number;
  activeIndex: number | null;
  onOpen: (i: number) => void;
  tone: 'navy' | 'ivory';
  staggerDelay: number;
}) {
  const review = testimonials[index];
  const isActive = activeIndex === index;
  const isDimmed = activeIndex !== null && !isActive;
  const isNavy = tone === 'navy';

  return (
    <motion.button
      type="button"
      layoutId={`testimonial-${index}`}
      onClick={() => onOpen(index)}
      aria-pressed={isActive}
      aria-label={t(lang, 'home.testimonials.open').replace(
        '{author}',
        review.author,
      )}
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={{ opacity: isDimmed ? 0.3 : 1 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{
        opacity: { duration: 0.3, ease: EASE_OUT },
        y: { duration: 0.4, ease: EASE_OUT, delay: staggerDelay },
        layout: { duration: 0.5, ease: EASE_IN_OUT },
      }}
      whileHover={{ scale: isActive ? 1 : 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={cn(
        'group focus-visible:ring-dt-gold relative flex aspect-square cursor-pointer flex-col justify-between rounded-xl p-3 text-left ring-1 outline-none focus-visible:ring-2 md:p-5',
        isNavy
          ? 'bg-review-gradient text-white ring-white/10'
          : 'bg-dt-ivory text-dt-navy ring-dt-gold/30',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'block text-2xl leading-none font-light',
          isNavy ? 'text-dt-gold' : 'text-dt-gold-text',
        )}
      >
        &ldquo;
      </span>
      <span className="line-clamp-4 text-xs leading-snug font-light sm:text-sm lg:text-lg">
        {review.excerpt[lang].replace(/^“|”$/g, '')}
      </span>
      <span
        className={cn(
          'flex items-center gap-1.5 font-mono text-[0.5rem] tracking-[0.2em] uppercase',
          isNavy ? 'text-dt-silver' : 'text-dt-graphite',
        )}
      >
        <span aria-hidden className="bg-dt-gold block h-px w-4" />
        <span className="truncate">{review.author}</span>
      </span>
      <AffordanceHint dark={isNavy} />
    </motion.button>
  );
}

function SceneTile({
  scene,
  staggerDelay,
}: {
  scene: Scene;
  staggerDelay: number;
}) {
  return (
    <motion.figure
      {...tileMotion(staggerDelay)}
      className="group ring-dt-navy/10 relative aspect-square overflow-hidden rounded-xl ring-1"
    >
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        <ResponsivePicture
          photo={scene.photo}
          sizes="(min-width: 768px) 20vw, 33vw"
        />
      </div>
      <div
        aria-hidden
        className="from-dt-navy/90 via-dt-navy/10 absolute inset-0 bg-linear-to-t to-transparent"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 p-2.5 font-mono text-[0.5rem] tracking-[0.2em] text-white/90 uppercase md:p-4">
        <span aria-hidden className="bg-dt-gold block h-px w-3 shrink-0" />
        <span className="truncate">{scene.caption}</span>
      </figcaption>
    </motion.figure>
  );
}

function StatTile({
  lang,
  stat,
  staggerDelay,
}: {
  lang: Lang;
  stat: Stat;
  staggerDelay: number;
}) {
  const { tone } = stat;
  const isNavy = tone === 'navy';
  return (
    <motion.div
      {...tileMotion(staggerDelay)}
      className={cn(
        'relative flex aspect-square flex-col justify-between rounded-xl p-3 ring-1 md:p-5',
        tone === 'gold' &&
          'text-dt-navy ring-dt-gold/40 bg-[image:var(--dt-gold-gradient)]',
        isNavy && 'bg-navy-gradient text-white ring-white/10',
        tone === 'ivory' && 'bg-dt-ivory text-dt-navy ring-dt-gold/30',
      )}
    >
      <span
        className={cn(
          'font-mono text-[0.5rem] tracking-[0.25em] uppercase',
          isNavy ? 'text-dt-silver' : 'text-dt-navy/70',
        )}
      >
        {t(lang, stat.label)}
      </span>
      <span
        className={cn(
          'text-4xl leading-[0.85] font-light tracking-tight md:text-5xl lg:text-6xl',
          isNavy && 'text-gold-gradient',
        )}
      >
        {t(lang, stat.value)}
      </span>
      <span
        className={cn(
          'flex items-center gap-1.5 font-mono text-[0.5rem] tracking-[0.2em] uppercase',
          isNavy ? 'text-dt-silver' : 'text-dt-navy/70',
        )}
      >
        <span
          aria-hidden
          className={cn(
            'block h-px w-4',
            isNavy ? 'bg-dt-gold' : 'bg-dt-navy/40',
          )}
        />
        <span className="truncate">{stat.sub}</span>
      </span>
    </motion.div>
  );
}

function GoogleTile({
  lang,
  staggerDelay,
}: {
  lang: Lang;
  staggerDelay: number;
}) {
  return (
    <motion.a
      {...tileMotion(staggerDelay)}
      href={googleProfile?.url}
      target="_blank"
      rel="noreferrer"
      className="group ring-dt-gold/40 hover:bg-dt-ivory focus-visible:ring-dt-gold relative flex aspect-square flex-col justify-between rounded-xl bg-white p-3 ring-1 transition-colors outline-none focus-visible:ring-2 md:p-5"
    >
      <span className="text-dt-graphite font-mono text-[0.5rem] tracking-[0.25em] uppercase">
        Google
      </span>
      <span className="text-dt-navy text-sm leading-snug font-light md:text-lg">
        {t(lang, 'home.testimonials.google')}
      </span>
      <span className="text-dt-gold-text flex items-center justify-between font-mono text-[0.5rem] tracking-[0.2em] uppercase">
        {t(lang, 'home.testimonials.googleCta')}
        <MoveUpRight
          aria-hidden
          className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.5}
        />
      </span>
      <span className="sr-only">({t(lang, 'a11y.opensInNewTab')})</span>
    </motion.a>
  );
}

function EmptyCell() {
  return (
    <div
      aria-hidden
      className="ring-dt-gold/20 aspect-square rounded-xl ring-1"
    />
  );
}

/* ────────────────────  QUOTE MODAL  ──────────────────── */

function QuoteModal({
  lang,
  review,
  index,
}: {
  lang: Lang;
  review: Testimonial;
  index: number;
}) {
  const isTranslated = review.original !== lang;

  return (
    <>
      <DialogOverlay asChild forceMount>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="bg-dt-navy/60 fixed inset-0 z-50 backdrop-blur-sm"
        />
      </DialogOverlay>

      <DialogPrimitive.Content
        asChild
        forceMount
        aria-describedby={undefined}
        onOpenAutoFocus={(ev) => ev.preventDefault()}
      >
        <motion.article
          layoutId={`testimonial-${index}`}
          transition={{ layout: { duration: 0.5, ease: EASE_IN_OUT } }}
          className="bg-review-gradient fixed top-1/2 left-1/2 z-50 max-h-[90svh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl shadow-2xl ring-1 ring-white/10 outline-none"
        >
          <DialogTitle className="sr-only">{review.author}</DialogTitle>

          <div
            aria-hidden
            className="pointer-events-none absolute -top-10 -right-6 aspect-[97.8/100] h-56 bg-[image:var(--dt-gold-gradient)] opacity-10 [mask:url(/logo/dolly-torres-mark-currentcolor.svg)_center/contain_no-repeat]"
          />

          <DialogClose
            aria-label={t(lang, 'home.testimonials.close')}
            className="absolute top-4 right-4 z-20 grid size-9 place-items-center rounded-full bg-white/15 text-white shadow-md ring-1 ring-white/25 backdrop-blur transition-transform duration-150 hover:bg-white/25 active:scale-95"
          >
            <X aria-hidden className="size-4" strokeWidth={1.5} />
          </DialogClose>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.2 }}
            className="relative p-8 md:p-12"
          >
            <span
              aria-hidden
              className="text-gold-gradient block text-6xl leading-none font-light md:text-7xl"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 text-base leading-relaxed font-light text-white md:text-lg">
              {review.quote[lang].replaceAll('{name}', site.name)}
            </blockquote>
            <footer className="mt-8 flex items-center gap-4">
              <span aria-hidden className="bg-dt-gold block h-px w-10" />
              <div className="space-y-1">
                <div className="text-gold-gradient font-mono text-[0.6875rem] tracking-[0.2em] uppercase">
                  {review.author}
                </div>
                <div className="text-dt-silver font-mono text-[0.5625rem] tracking-[0.2em] uppercase">
                  {[
                    review.location,
                    isTranslated && t(lang, 'home.testimonials.translated'),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              </div>
            </footer>
          </motion.div>
        </motion.article>
      </DialogPrimitive.Content>
    </>
  );
}

export default HomeTestimonials;
