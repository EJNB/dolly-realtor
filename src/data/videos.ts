// Featured videos from Dolly's YouTube channel (static until the build-time
// YouTube fetch is set up; see "Fuera de alcance" in CLAUDE.md).
// The videos are in Spanish; `title.en` is our translation for the English page.
import type { ImageMetadata } from 'astro';

import type { Lang } from '@/i18n';
import goodTimeToBuy from '@/assets/videos/dolly-torres-video-is-it-a-good-time-to-buy-a-home.jpg';
import closingCosts from '@/assets/videos/dolly-torres-video-can-we-negotiate-closing-costs.jpg';
import interestRates from '@/assets/videos/dolly-torres-video-how-high-will-interest-rates-go.jpg';

export type Video = {
  youtubeId: string;
  title: Record<Lang, string>;
  thumbnail: ImageMetadata;
};

export const videos: Video[] = [
  {
    youtubeId: 'MH8NO_ts4jI',
    title: {
      es: '¿Es buen momento para comprar casa?',
      en: 'Is it a good time to buy a home?',
    },
    thumbnail: goodTimeToBuy,
  },
  {
    youtubeId: 'uWFp-FIJHG8',
    title: {
      es: '¿Podemos negociar tus gastos de cierre?',
      en: 'Can we negotiate your closing costs?',
    },
    thumbnail: closingCosts,
  },
  {
    youtubeId: 'Rnf89i4PiQk',
    title: {
      es: '¿Hasta dónde subirán los intereses?',
      en: 'How high will interest rates go?',
    },
    thumbnail: interestRates,
  },
];
