import { Award, MoveRight } from 'lucide-react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import { Marquee } from '@/components/ui/marquee';
import { routePath } from '@/data/routes';
import { t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';

// A slim band of award logos; the full roster lives on /nosotros/#awards.
function HomeAwardsStrip({
  lang,
  logos,
}: {
  lang: Lang;
  logos: ResponsivePhoto[];
}) {
  return (
    <section className="bg-card border-dt-gold/20 border-y py-16 md:py-20">
      <div className="container flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-dt-gold-text flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.25em] uppercase">
            <Award aria-hidden className="size-4" strokeWidth={1.5} />
            {t(lang, 'about.awards.badge')}
          </div>
          <h2 className="text-dt-navy mt-5 text-3xl leading-[1.05] font-light tracking-tight md:text-4xl">
            {t(lang, 'about.awards.title')}
          </h2>
        </div>
        <a
          href={`${routePath('about', lang)}#awards`}
          className="group/more text-dt-navy inline-flex items-center gap-2 text-sm tracking-tight"
        >
          <span className="border-dt-gold border-b pb-0.5">
            {t(lang, 'home.awards.more')}
          </span>
          <MoveRight
            aria-hidden
            className="text-dt-gold-text size-4 transition-transform group-hover/more:translate-x-0.5"
            strokeWidth={1.5}
          />
        </a>
      </div>

      <Marquee
        pauseOnHover
        repeat={2}
        className="mt-10 mask-x-from-85% [--duration:60s] [--gap:1rem] md:mt-12"
      >
        {logos.map((logo) => (
          <figure
            key={logo.fallback}
            className="ring-dt-gold/30 relative h-28 w-44 shrink-0 overflow-hidden rounded-xl bg-white ring-1 md:h-32 md:w-52"
          >
            <ResponsivePicture
              photo={logo}
              sizes="208px"
              className="object-contain p-3"
            />
          </figure>
        ))}
      </Marquee>
    </section>
  );
}

export default HomeAwardsStrip;
