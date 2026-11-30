'use client';

// Grid of YouTube videos (16:9) or Shorts (9:16). Each card shows the
// thumbnail and only loads the youtube-nocookie player when clicked.
import { Play } from 'lucide-react';
import { useState } from 'react';

import { t, type Lang } from '@/i18n';
import { cn } from '@/lib/utils';

export type GridVideo = {
  id: string;
  title: string;
  // Language of the title, when it differs from the page (Spanish videos).
  titleLang?: Lang;
  thumbnail: string;
};

function VideoGrid({
  lang,
  kind,
  videos,
}: {
  lang: Lang;
  kind: 'video' | 'short';
  videos: GridVideo[];
}) {
  return (
    <ul
      className={cn(
        'grid gap-x-5 gap-y-10',
        kind === 'short'
          ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {videos.map((video) => (
        <li key={video.id}>
          <VideoCard lang={lang} kind={kind} video={video} />
        </li>
      ))}
    </ul>
  );
}

function VideoCard({
  lang,
  kind,
  video,
}: {
  lang: Lang;
  kind: 'video' | 'short';
  video: GridVideo;
}) {
  const [playing, setPlaying] = useState(false);
  const isShort = kind === 'short';

  return (
    <figure>
      <div
        className={cn(
          'relative overflow-hidden rounded-xl bg-black',
          isShort ? 'aspect-[9/16]' : 'aspect-video',
        )}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group/video focus-visible:ring-dt-gold absolute inset-0 outline-none focus-visible:ring-2 focus-visible:ring-inset"
          >
            <img
              src={video.thumbnail}
              alt=""
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="absolute inset-0 size-full object-cover transition duration-500 group-hover/video:scale-[1.04]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent"
            />
            <span className="text-dt-navy absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] shadow-lg transition-transform group-hover/video:scale-110">
              <Play className="ml-0.5 size-5 fill-current" />
            </span>
            <span className="sr-only">
              {t(lang, 'videos.play').replace('{title}', video.title)}
            </span>
          </button>
        )}
      </div>
      <figcaption
        lang={video.titleLang}
        className={cn(
          'text-dt-navy mt-3 leading-snug',
          isShort ? 'text-sm' : 'text-base',
        )}
      >
        {video.title}
      </figcaption>
    </figure>
  );
}

export default VideoGrid;
