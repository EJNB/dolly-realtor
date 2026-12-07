'use client';

// Auto-advancing testimonials carousel on a native scroll-snap track, so it
// also swipes on touch screens. It pauses on hover, keyboard focus, a hidden
// tab or the pause button, and never auto-advances with reduced motion.
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
  Star,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const AUTOPLAY_MS = 6000;

export type TestimonialSlide = {
  id: string;
  author: string;
  location?: string;
  rating: number;
  quote: string;
  translatedNote?: string;
  avatar?: ResponsivePhoto;
  // Scale applied around avatar.position to crop into the face.
  avatarZoom?: number;
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

function TestimonialsCarousel({
  lang,
  slides,
}: {
  lang: Lang;
  slides: TestimonialSlide[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      query.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  // The active slide is the one closest to the track's left edge.
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft + track.offsetLeft;
    const closest = slides.reduce(
      (best, slide, i) =>
        Math.abs(slide.offsetLeft - left) <
        Math.abs(slides[best].offsetLeft - left)
          ? i
          : best,
      0,
    );
    setActive(closest);
  };

  // At the end of the track (fewer slides left than fit), wrap to the start.
  const next = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    goTo(atEnd ? 0 : active + 1);
  }, [active, goTo]);

  const previous = () => {
    const track = trackRef.current;
    if (!track) return;
    goTo(track.scrollLeft <= 8 ? slides.length - 1 : active - 1);
  };

  const autoplay =
    playing && !hovered && !focused && !reducedMotion && !pageHidden;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(next, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, next, active]);

  return (
    <div
      role="region"
      aria-roledescription={t(lang, 'clients.carousel.roledescription')}
      aria-label={t(lang, 'clients.carousel.label')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node))
          setFocused(false);
      }}
    >
      <ul
        ref={trackRef}
        onScroll={onScroll}
        aria-live={autoplay ? 'off' : 'polite'}
        className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <li
            key={slide.id}
            role="group"
            aria-roledescription={t(lang, 'clients.carousel.slide')}
            aria-label={t(lang, 'clients.carousel.position')
              .replace('{n}', String(i + 1))
              .replace('{total}', String(slides.length))}
            className="flex shrink-0 basis-full snap-start md:basis-[calc(50%-0.75rem)]"
          >
            <TestimonialCard lang={lang} slide={slide} />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t(lang, 'clients.carousel.goTo').replace(
                '{n}',
                String(i + 1),
              )}
              aria-current={i === active ? 'true' : undefined}
              className="grid size-6 place-items-center"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-all duration-300',
                  i === active ? 'bg-dt-gold w-6' : 'bg-dt-silver w-1.5',
                )}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={t(
              lang,
              playing ? 'clients.carousel.pause' : 'clients.carousel.play',
            )}
            className="border-dt-silver text-dt-navy hover:border-dt-gold grid size-10 place-items-center rounded-full border bg-white transition-colors"
          >
            {playing ? (
              <Pause className="size-4" strokeWidth={1.5} />
            ) : (
              <Play className="size-4" strokeWidth={1.5} />
            )}
          </button>
          <button
            type="button"
            onClick={previous}
            aria-label={t(lang, 'clients.carousel.previous')}
            className="border-dt-silver text-dt-navy hover:border-dt-gold grid size-10 place-items-center rounded-full border bg-white transition-colors"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={t(lang, 'clients.carousel.next')}
            className="border-dt-silver text-dt-navy hover:border-dt-gold grid size-10 place-items-center rounded-full border bg-white transition-colors"
          >
            <ChevronRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard({
  lang,
  slide,
}: {
  lang: Lang;
  slide: TestimonialSlide;
}) {
  return (
    <figure className="bg-dt-navy bg-navy-gradient flex w-full flex-col rounded-xl p-8 text-white shadow-lg md:p-10">
      <div className="flex items-start justify-between gap-4">
        <Quote aria-hidden className="text-dt-gold size-8" strokeWidth={1.25} />
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              aria-hidden
              className={cn(
                'size-4',
                i < slide.rating
                  ? 'fill-dt-gold text-dt-gold'
                  : 'text-white/25',
              )}
            />
          ))}
          <span className="sr-only">
            {t(lang, 'clients.stars').replace('{rating}', String(slide.rating))}
          </span>
        </div>
      </div>

      <blockquote className="text-dt-silver-bright mt-5 flex-1 text-base leading-relaxed md:text-lg">
        <p>{slide.quote}</p>
      </blockquote>

      <figcaption className="mt-8 flex items-center gap-4 border-t border-white/15 pt-5">
        {slide.avatar ? (
          <picture className="ring-dt-gold/40 size-12 shrink-0 overflow-hidden rounded-full ring-2">
            <source type="image/avif" srcSet={slide.avatar.avif} sizes="48px" />
            <source type="image/webp" srcSet={slide.avatar.webp} sizes="48px" />
            <img
              src={slide.avatar.fallback}
              alt={slide.avatar.alt}
              width={48}
              height={48}
              loading="lazy"
              decoding="async"
              style={{
                objectPosition: slide.avatar.position,
                transform: `scale(${slide.avatarZoom ?? 1})`,
                transformOrigin: slide.avatar.position,
              }}
              className="size-full object-cover"
            />
          </picture>
        ) : (
          <span
            aria-hidden
            className="text-dt-navy grid size-12 shrink-0 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] text-sm font-medium"
          >
            {initials(slide.author)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-gold-gradient font-medium">{slide.author}</p>
          {slide.location && (
            <p className="text-dt-silver text-sm">{slide.location}</p>
          )}
        </div>
        {slide.translatedNote && (
          <p className="text-dt-silver shrink-0 text-xs">
            {slide.translatedNote}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

export default TestimonialsCarousel;
