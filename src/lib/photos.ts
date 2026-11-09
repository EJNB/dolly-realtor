// Build-time helpers that turn astro:assets images into props for React islands.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

export type ResponsivePhoto = {
  avif: string;
  webp: string;
  fallback: string;
  alt: string;
  // CSS object-position that keeps Dolly's face inside the crop.
  position: string;
};

export async function responsivePhoto(
  src: ImageMetadata,
  {
    alt,
    position = '50% 50%',
    widths = [400, 640, 800, 1080],
  }: {
    alt: string;
    position?: string;
    widths?: number[];
  },
): Promise<ResponsivePhoto> {
  // Never upscale: small logos only get the widths they can fill.
  const fitting = widths.filter((w) => w <= src.width);
  const usable = fitting.length > 0 ? fitting : [src.width];
  const width = Math.max(...usable);
  const [avif, webp] = await Promise.all(
    (['avif', 'webp'] as const).map((format) =>
      getImage({ src, width, widths: usable, format }),
    ),
  );
  return {
    avif: avif.srcSet.attribute,
    webp: webp.srcSet.attribute,
    fallback: webp.src,
    alt,
    position,
  };
}
