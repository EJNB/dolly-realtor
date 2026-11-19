import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

// <picture> with AVIF and WebP sources for photos prepared by responsivePhoto().
function ResponsivePicture({
  photo,
  sizes,
  className,
  decorative = false,
  eager = false,
}: {
  photo: ResponsivePhoto;
  sizes: string;
  className?: string;
  decorative?: boolean;
  // Above-the-fold photos (the LCP image) load right away.
  eager?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
      <img
        src={photo.fallback}
        alt={decorative ? '' : photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        style={{ objectPosition: photo.position }}
        className={cn('absolute inset-0 size-full object-cover', className)}
      />
    </picture>
  );
}

export default ResponsivePicture;
