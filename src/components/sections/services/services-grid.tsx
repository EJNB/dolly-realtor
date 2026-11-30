'use client';

// Verdict's services mosaic: two tall featured tiles, then the rest. Tiles 1
// and 2 rest in grayscale; on hover the hovered tile turns color and the
// others go gray.
import { MoveUpRight } from 'lucide-react';
import { motion } from 'motion/react';

import { Card } from '@/components/ui/card';
import { routePath } from '@/data/routes';
import { t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const RHYTHM_GRAYSCALE_INDEXES = new Set([1, 2]);

export type ServiceTileData = {
  key: string;
  name: string;
  tagline: string;
  href: string;
  photo: ResponsivePhoto;
};

function ServicesGrid({
  lang,
  services,
}: {
  lang: Lang;
  services: ServiceTileData[];
}) {
  const featured = services.slice(0, 2);
  const secondary = services.slice(2);
  // An odd tile out spans the full row.
  const hasWideLast = secondary.length % 2 === 1;

  return (
    <section className="hero-padding bg-dt-ivory overflow-hidden">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
        <Header lang={lang} />

        <div className="group/tiles grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:col-span-2">
          {featured.map((service, i) => (
            <ServiceTile
              key={service.key}
              service={service}
              variant="featured"
              delay={i * 0.06}
              defaultGrayscale={RHYTHM_GRAYSCALE_INDEXES.has(i)}
            />
          ))}

          <div className="col-span-full grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
            {secondary.map((service, i) => {
              const absoluteIndex = i + 2;
              return (
                <ServiceTile
                  key={service.key}
                  service={service}
                  variant="secondary"
                  delay={absoluteIndex * 0.06}
                  isWide={hasWideLast && i === secondary.length - 1}
                  defaultGrayscale={RHYTHM_GRAYSCALE_INDEXES.has(absoluteIndex)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Header({ lang }: { lang: Lang }) {
  const item = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0 },
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-15%' }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className="flex flex-col justify-between lg:col-span-1"
    >
      <div>
        <motion.p
          variants={item}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="text-dt-gold-text flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase"
        >
          <span aria-hidden className="bg-dt-gold h-px w-8" />
          {t(lang, 'services.badge')}
        </motion.p>
        <motion.h1
          variants={item}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="text-dt-navy mt-8 text-4xl leading-[1.02] font-light tracking-tight md:text-5xl lg:text-6xl"
        >
          {t(lang, 'services.title')}
        </motion.h1>
        <motion.p
          variants={item}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="text-dt-graphite mt-6 max-w-sm text-base md:text-lg"
        >
          {t(lang, 'services.intro')}
        </motion.p>
      </div>

      <motion.a
        variants={item}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        href={routePath('consultation', lang)}
        className="text-dt-navy mt-10 inline-flex h-12 items-center gap-2 self-start rounded-4xl bg-[image:var(--dt-gold-gradient)] px-6 text-sm font-medium transition hover:brightness-105 lg:mt-12"
      >
        {t(lang, 'nav.cta')}
        <MoveUpRight className="size-4" strokeWidth={1.5} />
      </motion.a>
    </motion.div>
  );
}

function ServiceTile({
  service,
  variant,
  delay,
  isWide = false,
  defaultGrayscale = false,
}: {
  service: ServiceTileData;
  variant: 'featured' | 'secondary';
  delay: number;
  isWide?: boolean;
  defaultGrayscale?: boolean;
}) {
  const isFeatured = variant === 'featured';
  const sizes = isFeatured
    ? '(min-width: 768px) 30vw, 100vw'
    : isWide
      ? '(min-width: 768px) 44vw, 100vw'
      : '(min-width: 768px) 22vw, 100vw';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
      className={cn(isWide && 'sm:col-span-2')}
    >
      <a
        href={service.href}
        className="group/tile focus-visible:ring-dt-gold/50 block overflow-hidden rounded-xl outline-none focus-visible:ring-2"
      >
        <Card
          variant="image"
          className={cn(
            'relative isolate ring-0',
            isFeatured
              ? 'aspect-[3/4]'
              : isWide
                ? 'aspect-[21/9]'
                : 'aspect-[4/3]',
          )}
        >
          <picture>
            <source
              type="image/avif"
              srcSet={service.photo.avif}
              sizes={sizes}
            />
            <source
              type="image/webp"
              srcSet={service.photo.webp}
              sizes={sizes}
            />
            <img
              src={service.photo.fallback}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ objectPosition: service.photo.position }}
              className={cn(
                'absolute inset-0 size-full object-cover transition duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-transform group-hover/tile:scale-[1.04]',
                defaultGrayscale && 'grayscale',
                'group-has-[a:hover]/tiles:grayscale',
                'group-hover/tile:!grayscale-0',
              )}
            />
          </picture>
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-black/35"
          />

          <div
            className={cn(
              'absolute inset-0 flex flex-col justify-between text-white',
              isFeatured ? 'p-6 md:p-8' : 'p-5 md:p-6',
            )}
          >
            <div className="flex items-start justify-end">
              <span className="grid size-9 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/25 backdrop-blur-sm transition-transform duration-300 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5">
                <MoveUpRight className="size-4" strokeWidth={1.5} />
              </span>
            </div>

            <div>
              <h2
                className={cn(
                  'leading-tight font-light tracking-tight',
                  isFeatured
                    ? 'text-2xl md:text-3xl lg:text-4xl'
                    : 'text-lg md:text-xl',
                )}
              >
                {service.name}
              </h2>
              <p
                className={cn(
                  'mt-2 max-w-xs leading-snug text-white/85',
                  isFeatured ? 'text-sm md:text-base' : 'text-xs md:text-sm',
                )}
              >
                {service.tagline}
              </p>
            </div>
          </div>
        </Card>
      </a>
    </motion.div>
  );
}

export default ServicesGrid;
