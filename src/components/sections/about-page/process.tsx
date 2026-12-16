'use client';

import {
  Compass,
  Handshake,
  KeyRound,
  Landmark,
  MessagesSquare,
  MoveUpRight,
  type LucideIcon,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { routePath } from '@/data/routes';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export type StepKey =
  | 'listen'
  | 'strategy'
  | 'financing'
  | 'negotiate'
  | 'keys';

type Step = {
  roman: string;
  key: StepKey;
  icon: LucideIcon;
  // External page the whole card opens in a new tab, with a visible CTA.
  link?: { href: string; label: UiKey };
};

const STEPS: Step[] = [
  { roman: 'I', key: 'listen', icon: MessagesSquare },
  { roman: 'II', key: 'strategy', icon: Compass },
  {
    roman: 'III',
    key: 'financing',
    icon: Landmark,
    link: {
      href: site.licenses.mortgage.preApprovalUrl,
      label: 'about.process.financing.cta',
    },
  },
  { roman: 'IV', key: 'negotiate', icon: Handshake },
  { roman: 'V', key: 'keys', icon: KeyRound },
];

// Verdict's "What We Do" card grid, retold as Dolly's five-step process
// plus a navy card that invites the visitor to start with step one. Each step
// opens on a photo (prepared in ProcessSection.astro) under a navy veil.
function AboutProcess({
  lang,
  photos,
}: {
  lang: Lang;
  photos: Record<StepKey, ResponsivePhoto>;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-card">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <div className="text-dt-gold-text flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
                <span aria-hidden className="bg-dt-gold h-px w-8" />
                {t(lang, 'about.process.eyebrow')}
              </div>
              <h2 className="text-dt-navy mt-8 max-w-2xl text-4xl leading-[1.05] font-light tracking-tight md:text-5xl">
                {t(lang, 'about.process.titleLead')}{' '}
                <span className="text-dt-gold-text">
                  {t(lang, 'about.process.titleAccent')}
                </span>
              </h2>
            </div>
            <p className="text-dt-graphite max-w-sm text-base leading-relaxed md:text-right">
              {t(lang, 'about.process.description')}
            </p>
          </motion.div>

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
            {STEPS.map((step, i) => (
              <StepCard
                key={step.key}
                lang={lang}
                step={step}
                photo={photos[step.key]}
                index={i}
              />
            ))}
            <StartCard lang={lang} />
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}

function StepCard({
  lang,
  step,
  photo,
  index,
}: {
  lang: Lang;
  step: Step;
  photo: ResponsivePhoto;
  index: number;
}) {
  const { roman, key, icon: Icon, link } = step;
  const title = t(lang, `about.process.${key}.title` as UiKey);
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.06 }}
      className={cn(
        'ring-dt-navy/10 bg-dt-ivory relative flex flex-col overflow-hidden rounded-xl ring-1',
        link &&
          'group/card hover:ring-dt-gold focus-within:ring-dt-gold transition-shadow focus-within:ring-2',
      )}
    >
      <div className="bg-dt-navy relative aspect-[3/1] sm:aspect-[5/2]">
        <ResponsivePicture
          photo={photo}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        />
        <div
          aria-hidden
          className="from-dt-navy/85 via-dt-navy/35 to-dt-navy/15 absolute inset-0 bg-gradient-to-t"
        />
        <span className="text-dt-silver-bright font-display absolute top-4 left-4 text-sm leading-none font-light">
          {roman}
        </span>
        <span className="border-dt-gold/70 bg-dt-navy/60 absolute bottom-4 left-4 grid size-11 place-items-center rounded-full border backdrop-blur-sm">
          <Icon
            aria-hidden
            className="text-dt-gold size-5"
            strokeWidth={1.25}
          />
        </span>
      </div>
      <div className="flex-1 p-5">
        <h3 className="text-dt-navy text-lg leading-tight font-light tracking-tight">
          {link ? (
            // The link stretches over the whole card (after:inset-0).
            <a
              href={link.href}
              target="_blank"
              rel="noopener"
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              {title}
              <span className="sr-only">
                {' '}
                ({t(lang, 'a11y.opensInNewTab')})
              </span>
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="text-dt-graphite mt-2 text-sm leading-relaxed">
          {t(lang, `about.process.${key}.body` as UiKey).replace(
            '{mortgage}',
            site.licenses.mortgage.company,
          )}
        </p>
        {link && (
          <span
            aria-hidden
            className="text-dt-gold-text mt-4 inline-flex items-center gap-2 text-sm"
          >
            {t(lang, link.label)}
            <MoveUpRight
              className="size-3.5 transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </span>
        )}
      </div>
    </motion.li>
  );
}

// Replaces Verdict's "Meet the team" card with a call to start step one.
function StartCard({ lang }: { lang: Lang }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
    >
      <a
        href={routePath('consultation', lang)}
        className="group/start bg-navy-gradient flex h-full min-h-52 flex-col justify-between gap-6 rounded-xl p-5"
      >
        <p className="text-gold-gradient text-xl leading-snug font-light tracking-tight transition-transform duration-300 group-hover/start:-translate-y-0.5 md:text-2xl">
          {t(lang, 'about.process.cta')}
        </p>
        <span className="text-dt-silver-bright inline-flex items-center justify-end gap-3 text-sm tracking-tight">
          {t(lang, 'cta.bookConsultation')}
          <span className="text-dt-navy grid size-10 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] transition-transform group-hover/start:translate-x-0.5 group-hover/start:-translate-y-0.5">
            <MoveUpRight className="size-4" strokeWidth={1.5} />
          </span>
        </span>
      </a>
    </motion.li>
  );
}

export default AboutProcess;
