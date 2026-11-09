'use client';

import { Check } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const VALUES: UiKey[] = [
  'about.mission.value1',
  'about.mission.value2',
  'about.mission.value3',
  'about.mission.value4',
  'about.mission.value5',
  'about.mission.value6',
];

// Gold L-shaped corners around the photo, like a jeweler's frame.
const CORNERS = [
  '-top-3 -left-3 border-t border-l',
  '-top-3 -right-3 border-t border-r',
  '-bottom-3 -left-3 border-b border-l',
  '-bottom-3 -right-3 border-b border-r',
];

// Verdict's "Our Mission" (photo + text + value list) on ivory.
function AboutMission({ lang, photo }: { lang: Lang; photo: ResponsivePhoto }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-ivory-fade relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-0 size-[48rem] -translate-x-1/3 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--dt-gold)_18%,transparent),transparent_65%)]"
        />
        <div className="relative container">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-12%' }}
              transition={{ duration: 0.85, ease: EASE_OUT }}
              className="relative mx-3"
            >
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-square">
                <ResponsivePicture
                  photo={photo}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              {CORNERS.map((corner, i) => (
                <motion.span
                  key={corner}
                  aria-hidden
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className={`border-dt-gold absolute size-10 md:size-14 ${corner}`}
                />
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            >
              <div className="text-dt-gold-text flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
                <span aria-hidden className="bg-dt-gold h-px w-8" />
                {t(lang, 'about.mission.eyebrow')}
              </div>

              <h2 className="text-dt-navy mt-8 text-3xl leading-[1.1] font-light tracking-tight md:text-4xl lg:text-5xl">
                {t(lang, 'about.mission.title')}
              </h2>

              <p className="text-dt-graphite mt-8 max-w-xl text-base leading-relaxed md:text-lg">
                {t(lang, 'about.mission.body')}
              </p>

              <ul className="border-dt-gold/40 mt-10 grid grid-cols-1 gap-x-8 gap-y-4 border-t pt-10 sm:grid-cols-2">
                {VALUES.map((key, i) => {
                  const [lead, ...rest] = t(lang, key).split(' · ');
                  return (
                    <motion.li
                      key={key}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-10%' }}
                      transition={{
                        duration: 0.5,
                        ease: EASE_OUT,
                        delay: i * 0.06,
                      }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-dt-navy mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)]">
                        <Check className="size-3" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm tracking-tight md:text-base">
                        <span className="text-dt-gold-text font-medium">
                          {lead}
                        </span>
                        {rest.map((word) => (
                          <span key={word} className="text-dt-navy">
                            {' · '}
                            {word}
                          </span>
                        ))}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default AboutMission;
