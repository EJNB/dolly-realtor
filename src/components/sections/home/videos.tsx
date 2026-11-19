'use client';

import { MoveUpRight, Play } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import { useState } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import SectionHeader from '@/components/elements/section-header';
import { Button } from '@/components/ui/button';
import { site } from '@/data/site';
import { t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const channel = site.social.find((s) => s.network === 'youtube');

export type VideoItem = {
  youtubeId: string;
  title: string;
  thumbnail: ResponsivePhoto;
};

// New section (the current site has a YouTube block): three featured videos.
// Each one shows its thumbnail and only loads YouTube's player when clicked.
function HomeVideos({ lang, videos }: { lang: Lang; videos: VideoItem[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-ivory-fade">
        <div className="container">
          <SectionHeader
            badge={t(lang, 'home.videos.badge')}
            heading={
              <span className="text-dt-navy">
                {t(lang, 'home.videos.title')}
              </span>
            }
            description={
              <span className="text-dt-graphite">
                {t(lang, 'home.videos.description')}
              </span>
            }
            mark={
              <Play
                aria-hidden
                className="text-dt-gold size-10"
                strokeWidth={1}
              />
            }
          />

          <ul className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3 md:gap-5 lg:mt-20">
            {videos.map((video, i) => (
              <motion.li
                key={video.youtubeId}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.08 }}
              >
                <VideoCard lang={lang} video={video} />
              </motion.li>
            ))}
          </ul>

          {channel && (
            <div className="mt-10 flex md:mt-14 md:justify-center">
              <Button
                asChild
                size="lg"
                className="bg-navy-gradient text-dt-ivory hover:brightness-125"
              >
                <a href={channel.url} target="_blank" rel="noreferrer">
                  {t(lang, 'home.videos.subscribe')}
                  <MoveUpRight className="size-4" strokeWidth={1.5} />
                  <span className="sr-only">
                    ({t(lang, 'a11y.opensInNewTab')})
                  </span>
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>
    </MotionConfig>
  );
}

function VideoCard({ lang, video }: { lang: Lang; video: VideoItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article>
      <div className="ring-dt-navy/10 bg-dt-navy relative aspect-video overflow-hidden rounded-xl ring-1">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={t(lang, 'home.videos.play').replace(
              '{title}',
              video.title,
            )}
            className="group focus-visible:ring-dt-gold absolute inset-0 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset"
          >
            <span className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <ResponsivePicture
                photo={video.thumbnail}
                sizes="(min-width: 768px) 33vw, 100vw"
                decorative
              />
            </span>
            <span
              aria-hidden
              className="bg-dt-navy/10 group-hover:bg-dt-navy/0 absolute inset-0 transition-colors"
            />
            <span
              aria-hidden
              className="text-dt-navy absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] shadow-lg ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110"
            >
              <Play
                className="ml-0.5 size-6"
                fill="currentColor"
                strokeWidth={0}
              />
            </span>
          </button>
        )}
      </div>
      <h3 className="text-dt-navy mt-5 text-lg leading-snug font-light tracking-tight md:text-xl">
        {video.title}
      </h3>
      {lang !== 'es' && (
        <p className="text-dt-gold-text mt-2 font-mono text-[0.5625rem] tracking-[0.2em] uppercase">
          {t(lang, 'home.videos.spanish')}
        </p>
      )}
    </article>
  );
}

export default HomeVideos;
