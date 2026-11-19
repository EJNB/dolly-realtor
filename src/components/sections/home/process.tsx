'use client';

import { ChevronsRight, MoveUpRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import SectionHeader from '@/components/elements/section-header';
import { Button } from '@/components/ui/button';
import { routePath } from '@/data/routes';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

// Same five steps (and copy) as "Cómo trabajo" on /nosotros/.
const STEP_KEYS = [
  'listen',
  'strategy',
  'financing',
  'negotiate',
  'keys',
] as const;
export type StepKey = (typeof STEP_KEYS)[number];

const EASE_OUT = [0, 0, 0.2, 1] as const;
const EASE_CURTAIN = [0.65, 0, 0.35, 1] as const;
const EASE_SETTLE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 5000;
const CURTAIN = 0.55;
const IMAGE_SCALE = 1.05;

// Verdict's auto-advancing process panel: each step reveals its photo with a
// curtain wipe and a gold sweep line, with step tabs and a progress bar below.
function HomeProcess({
  lang,
  photos,
}: {
  lang: Lang;
  photos: Record<StepKey, ResponsivePhoto>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { amount: 0.7 });

  const steps = STEP_KEYS.map((key) => ({
    key,
    title: t(lang, `about.process.${key}.title` as UiKey),
    body: t(lang, `about.process.${key}.body` as UiKey).replace(
      '{mortgage}',
      site.licenses.mortgage.company,
    ),
    photo: photos[key],
  }));

  const shownIndex = hoverIndex ?? activeIndex;
  const shown = steps[shownIndex];
  const isPaused = hoverIndex !== null || !inView;
  const progress = useMotionValue(0);

  useEffect(() => {
    if (isPaused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = progress.get() + (now - last) / STEP_MS;
      last = now;
      if (next >= 1) {
        progress.set(0);
        setActiveIndex((prev) => (prev + 1) % STEP_KEYS.length);
        return;
      }
      progress.set(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeIndex, isPaused, progress]);

  const stepLabel = (i: number) =>
    t(lang, 'home.process.step')
      .replace('{n}', String(i + 1))
      .replace('{total}', String(steps.length));

  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-ivory-fade">
        <div className="container">
          <SectionHeader
            badge={t(lang, 'about.process.eyebrow')}
            heading={
              <span className="text-dt-navy">
                {t(lang, 'about.process.titleLead')}{' '}
                <span className="text-dt-gold-text">
                  {t(lang, 'about.process.titleAccent')}
                </span>
              </span>
            }
            description={
              <span className="text-dt-graphite">
                {t(lang, 'about.process.description')}
              </span>
            }
            mark={
              <ChevronsRight
                aria-hidden
                className="text-dt-gold size-10"
                strokeWidth={1}
              />
            }
          />

          <div
            ref={panelRef}
            className="ring-dt-navy/10 relative mt-12 overflow-hidden rounded-xl ring-1 md:mt-16 lg:mt-20"
            onMouseLeave={() => setHoverIndex(null)}
          >
            <div className="bg-dt-navy relative aspect-[4/5] md:aspect-[16/9]">
              {steps.map((step, i) => {
                const isShown = i === shownIndex;
                return (
                  <motion.div
                    key={step.key}
                    aria-hidden={!isShown}
                    initial={false}
                    animate={{
                      clipPath: isShown
                        ? 'inset(0% 0% 0% 0%)'
                        : 'inset(0% 0% 0% 100%)',
                    }}
                    transition={{ duration: CURTAIN, ease: EASE_CURTAIN }}
                    className="absolute inset-0 will-change-[clip-path]"
                  >
                    <motion.div
                      initial={false}
                      animate={{ scale: isShown ? 1 : IMAGE_SCALE }}
                      transition={{
                        duration: isShown ? CURTAIN * 1.25 : CURTAIN,
                        ease: EASE_SETTLE,
                      }}
                      className="absolute inset-0"
                    >
                      <ResponsivePicture
                        photo={step.photo}
                        sizes="(min-width: 1432px) 1400px, 100vw"
                      />
                    </motion.div>
                  </motion.div>
                );
              })}

              <AnimatePresence>
                <motion.span
                  key={`sweep-${shown.key}`}
                  aria-hidden
                  initial={{ left: '-2px', opacity: 0 }}
                  animate={{
                    left: 'calc(100% + 2px)',
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: CURTAIN,
                    ease: EASE_CURTAIN,
                    opacity: { times: [0, 0.15, 0.85, 1] },
                  }}
                  className="bg-dt-gold pointer-events-none absolute inset-y-0 z-10 w-px"
                />
              </AnimatePresence>

              <div
                aria-hidden
                className="from-dt-navy/90 via-dt-navy/30 absolute inset-0 bg-linear-to-t to-transparent"
              />
              <div
                aria-hidden
                className="from-dt-navy/50 absolute inset-y-0 left-0 w-2/3 bg-linear-to-r to-transparent"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${shown.key}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="absolute right-5 bottom-6 left-5 text-white md:right-16 md:bottom-14 md:left-16"
                >
                  <div className="text-dt-gold flex items-center gap-3">
                    <span aria-hidden className="h-px w-8 bg-current md:w-10" />
                    <span className="font-mono text-xs tracking-widest uppercase md:text-sm">
                      {stepLabel(shownIndex)}
                    </span>
                  </div>
                  <h3 className="text-gold-gradient mt-3 pb-1 text-5xl leading-[0.95] font-light tracking-tight md:mt-6 md:text-7xl lg:text-8xl">
                    {shown.title}
                  </h3>
                  <p className="text-dt-silver-bright mt-4 max-w-lg text-sm leading-snug md:mt-8 md:text-base md:leading-relaxed lg:text-lg">
                    {shown.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <ol className="bg-dt-navy grid grid-cols-5 border-t border-white/10 text-white">
              {steps.map((step, i) => {
                const isActive = i === activeIndex;
                const isShown = i === shownIndex;
                return (
                  <li key={step.key} className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      onMouseEnter={() => setHoverIndex(i)}
                      onFocus={() => setHoverIndex(i)}
                      onBlur={() => setHoverIndex(null)}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={`${stepLabel(i)}: ${step.title}`}
                      className={cn(
                        'focus-visible:ring-dt-gold/60 relative flex h-16 w-full flex-col items-center justify-center gap-1 px-3 text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset md:h-20 md:gap-1.5',
                        isActive
                          ? 'text-white'
                          : isShown
                            ? 'text-dt-silver-bright'
                            : 'text-dt-silver/70 hover:text-dt-silver-bright',
                      )}
                    >
                      <span className="text-dt-gold/80 font-mono text-[0.5625rem] tracking-[0.2em] uppercase md:text-[0.625rem]">
                        {t(lang, 'home.process.stepShort').replace(
                          '{n}',
                          String(i + 1),
                        )}
                      </span>
                      <span className="hidden text-sm font-light tracking-tight md:inline md:text-base">
                        {step.title}
                      </span>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-white/10"
                      >
                        {isActive && (
                          <motion.span
                            style={{ scaleX: progress }}
                            className="bg-dt-gold block size-full origin-left"
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 md:mt-14 md:flex-row md:items-center">
            <p className="text-dt-navy max-w-xl text-xl leading-snug font-light tracking-tight md:text-2xl">
              {t(lang, 'about.process.cta')}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-navy-gradient text-dt-ivory shrink-0 hover:brightness-125"
            >
              <a href={routePath('consultation', lang)}>
                {t(lang, 'cta.bookConsultation')}
                <MoveUpRight className="size-4" strokeWidth={1.5} />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default HomeProcess;
