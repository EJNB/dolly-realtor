'use client';

import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { useEffect, useLayoutEffect, useRef } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type StatKey = 'experience' | 'markets' | 'awards' | 'service';
type Tone = 'navy' | 'ivory';

type Cell = { type: 'stat'; key: StatKey } | { type: 'photo'; index: number };

// Verdict's 4×2 checkerboard. Photo order is deliberate: in photo 16 Dolly
// faces the "markets" cell and in photo 18 her open hand presents "awards".
const ROWS: { tone: Tone; cells: Cell[] }[] = [
  {
    tone: 'navy',
    cells: [
      { type: 'stat', key: 'experience' },
      { type: 'photo', index: 0 },
      { type: 'stat', key: 'markets' },
      { type: 'photo', index: 1 },
    ],
  },
  {
    tone: 'ivory',
    cells: [
      { type: 'photo', index: 2 },
      { type: 'stat', key: 'awards' },
      { type: 'photo', index: 3 },
      { type: 'stat', key: 'service' },
    ],
  },
];

function AboutStats({
  lang,
  photos,
}: {
  lang: Lang;
  photos: ResponsivePhoto[];
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section>
        {ROWS.map((row, r) => (
          <div
            key={r}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          >
            {row.cells.map((cell, i) =>
              cell.type === 'stat' ? (
                <StatCell
                  key={i}
                  lang={lang}
                  statKey={cell.key}
                  tone={row.tone}
                  index={i}
                />
              ) : (
                <PhotoCell key={i} photo={photos[cell.index]} index={i} />
              ),
            )}
          </div>
        ))}
      </section>
    </MotionConfig>
  );
}

function StatCell({
  lang,
  statKey,
  tone,
  index,
}: {
  lang: Lang;
  statKey: StatKey;
  tone: Tone;
  index: number;
}) {
  const navy = tone === 'navy';
  const key = (part: 'eyebrow' | 'value' | 'body') =>
    `about.stats.${statKey}.${part}` as UiKey;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: index * 0.08 }}
      className={cn(
        'flex aspect-square flex-col justify-between gap-10 p-8 md:p-10 lg:p-12',
        navy ? 'bg-navy-gradient' : 'bg-ivory-gradient',
      )}
    >
      <div
        className={cn(
          'flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase',
          navy ? 'text-dt-silver' : 'text-dt-gold-text',
        )}
      >
        <span
          aria-hidden
          className={cn('h-px w-8', navy ? 'bg-dt-silver/50' : 'bg-dt-gold')}
        />
        {t(lang, key('eyebrow'))}
      </div>
      <div>
        <p
          className={cn(
            'text-5xl leading-none font-light tracking-tight md:text-6xl lg:text-7xl',
            navy ? 'text-gold-gradient' : 'text-dt-navy',
          )}
        >
          <CountUp value={t(lang, key('value'))} />
        </p>
        <p
          className={cn(
            'mt-6 max-w-[32ch] text-sm leading-relaxed md:text-base',
            navy ? 'text-silver-gradient' : 'text-dt-graphite',
          )}
        >
          {t(lang, key('body'))}
        </p>
      </div>
    </motion.div>
  );
}

// Counts "8+" or "9" up from zero when it scrolls into view; other values
// ("2 en 1") render as is. Screen readers only get the final value.
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduceMotion = useReducedMotion();
  const match = /^(\d+)(\+?)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match?.[2] ?? '';
  const countable = target !== null && !reduceMotion;

  useLayoutEffect(() => {
    if (countable && ref.current) ref.current.textContent = `0${suffix}`;
  }, [countable, suffix]);

  useEffect(() => {
    if (!countable || !inView) return;
    const el = ref.current;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: EASE_OUT,
      onUpdate: (v) => {
        if (el) el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [countable, inView, target, suffix]);

  return (
    <>
      <span ref={ref} aria-hidden>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

function PhotoCell({
  photo,
  index,
}: {
  photo: ResponsivePhoto;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.75, ease: EASE_OUT, delay: index * 0.08 }}
      className="group relative aspect-square overflow-hidden"
    >
      <ResponsivePicture
        photo={photo}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </motion.div>
  );
}

export default AboutStats;
