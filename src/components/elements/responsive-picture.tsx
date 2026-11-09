import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

// <picture> with AVIF and WebP sources for photos prepared by responsivePhoto().
function ResponsivePicture({
  photo,
  sizes,
  className,
  decorative = false,
}: {
  photo: ResponsivePhoto;
  sizes: string;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
      <img
        src={photo.fallback}
        alt={decorative ? '' : photo.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: photo.position }}
        className={cn('absolute inset-0 size-full object-cover', className)}
      />
    </picture>
  );
}

export default ResponsivePicture;
