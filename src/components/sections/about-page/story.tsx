'use client';

import { KeyRound, MoveUpRight } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { Fragment } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { Button } from '@/components/ui/button';
import { routePath, type RouteKey } from '@/data/routes';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export type StoryPhotos = {
  pills: [ResponsivePhoto, ResponsivePhoto];
  portrait: ResponsivePhoto;
};

const BODY: UiKey[] = [
  'about.story.p1',
  'about.story.p2',
  'about.story.p3',
  'about.story.p4',
];

const HELP_LINKS: { key: UiKey; route: RouteKey }[] = [
  { key: 'about.story.buy', route: 'buyers' },
  { key: 'about.story.sell', route: 'sellers' },
  { key: 'about.story.mortgage', route: 'loanPrograms' },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
};

const wordVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

const pillVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

const fill = (text: string) =>
  text
    .replace('{realEstate}', site.licenses.realEstate.company)
    .replace('{mortgage}', site.licenses.mortgage.company);

// Verdict's "Our Story": centered headline with inline photo pills, now
// followed by Dolly's first-person bio next to an office portrait.
function AboutStory({ lang, photos }: { lang: Lang; photos: StoryPhotos }) {
  const tokens = t(lang, 'about.story.title').split(' ');

  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-card overflow-hidden">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-15%' }}
            variants={containerVariants}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              variants={wordVariants}
              className="text-dt-gold-text flex items-center justify-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase"
            >
              <span aria-hidden className="bg-dt-gold h-px w-8" />
              {t(lang, 'about.story.eyebrow')}
            </motion.div>

            <h2 className="text-dt-navy mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-3xl leading-[1.15] font-light tracking-tight md:gap-x-4 md:text-4xl lg:text-5xl">
              {tokens.map((token, i) => {
                if (token === '{photo1}' || token === '{photo2}') {
                  const photo = photos.pills[token === '{photo1}' ? 0 : 1];
                  return (
                    <motion.span
                      key={i}
                      variants={pillVariants}
                      className="ring-dt-gold/60 relative inline-block h-10 w-14 overflow-hidden rounded-full ring-1 md:h-12 md:w-20 lg:h-14 lg:w-24"
                    >
                      <ResponsivePicture
                        photo={photo}
                        sizes="96px"
                        decorative
                      />
                    </motion.span>
                  );
                }
                if (token === '{key}') {
                  return (
                    <motion.span
                      key={i}
                      aria-hidden
                      variants={pillVariants}
                      className="text-dt-navy inline-grid h-10 w-14 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] md:h-12 md:w-20 lg:h-14 lg:w-24"
                    >
                      <KeyRound
                        className="size-5 md:size-6 lg:size-7"
                        strokeWidth={1.25}
                      />
                    </motion.span>
                  );
                }
                return (
                  // The space is a sibling text node: invisible between flex items, but it
                  // keeps the words apart for screen readers.
                  <Fragment key={i}>
                    <motion.span variants={wordVariants}>
                      {token}
                    </motion.span>{' '}
                  </Fragment>
                );
              })}
            </h2>
          </motion.div>

          <div className="mt-16 grid items-center gap-14 md:mt-24 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <Portrait lang={lang} photo={photos.portrait} />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 }}
              className="max-w-xl"
            >
              <div className="text-dt-graphite space-y-5 text-base leading-relaxed md:text-lg">
                {BODY.map((key, i) => (
                  <p
                    key={key}
                    className={
                      i === 0
                        ? 'first-letter:text-dt-gold-text first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:text-6xl first-letter:leading-[0.8] first-letter:font-light'
                        : undefined
                    }
                  >
                    {fill(t(lang, key))}
                  </p>
                ))}
              </div>

              <div className="border-dt-gold/40 mt-10 border-t pt-8">
                <p className="text-dt-navy font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
                  {t(lang, 'about.story.help')}
                </p>
                <ul className="text-dt-navy mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl font-light tracking-tight md:text-3xl">
                  {HELP_LINKS.map(({ key, route }, i) => (
                    <li key={key} className="flex items-center gap-3">
                      {i > 0 && (
                        <span
                          aria-hidden
                          className="bg-dt-gold size-1.5 rounded-full"
                        />
                      )}
                      <a
                        href={routePath(route, lang)}
                        className="decoration-dt-gold hover:text-dt-gold-text underline-offset-[6px] transition-colors hover:underline"
                      >
                        {t(lang, key)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                size="lg"
                className="text-dt-navy mt-10 bg-[image:var(--dt-gold-gradient)] hover:brightness-105"
              >
                <a href={routePath('consultation', lang)}>
                  {t(lang, 'cta.bookConsultation')}
                  <MoveUpRight className="size-4" strokeWidth={1.5} />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

// Office portrait in an offset gold frame, with the licensing badge on top.
function Portrait({ lang, photo }: { lang: Lang; photo: ResponsivePhoto }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ duration: 0.85, ease: EASE_OUT }}
      className="relative mx-auto w-full max-w-md pr-4 pb-4 lg:max-w-none"
    >
      <div
        aria-hidden
        className="border-dt-gold/70 absolute inset-0 top-4 left-4 border"
      />
      <div className="relative aspect-[4/5] overflow-hidden">
        <ResponsivePicture
          photo={photo}
          sizes="(min-width: 1024px) 40vw, (min-width: 448px) 28rem, 100vw"
        />
      </div>

      <div className="bg-navy-gradient absolute right-8 bottom-10 left-4 flex items-center gap-3 px-4 py-3 shadow-xl sm:right-auto sm:left-6">
        <div aria-hidden className="flex gap-1">
          {['FL', 'KY'].map((state) => (
            <span
              key={state}
              className="text-dt-navy ring-dt-navy grid size-8 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] font-mono text-[0.625rem] font-medium ring-2"
            >
              {state}
            </span>
          ))}
        </div>
        <span className="text-dt-silver font-mono text-[0.625rem] tracking-[0.2em] uppercase">
          {t(lang, 'about.story.licensed')}
        </span>
      </div>
    </motion.div>
  );
}

export default AboutStory;
