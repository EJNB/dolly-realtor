// Reviewer photos from the old dolly.realtor testimonials, keyed by
// testimonial id: [photo, focal point, zoom]. The focal point is where the
// face sits and the zoom crops into it inside the small avatar circle. Libertad Labastida's old photo shows a street, not her, so
// she gets initials instead.
import type { ImageMetadata } from 'astro';

import alexisMolina from '@/assets/testimonials/alexis-molina-dolly-torres-client.jpg';
import balaguerMayli from '@/assets/testimonials/balaguer-mayli-dolly-torres-client.jpg';

export const testimonialPhotos: Record<
  string,
  [ImageMetadata, string, number]
> = {
  'alexis-molina': [alexisMolina, '27% 38%', 2.2],
  'balaguer-mayli': [balaguerMayli, '78% 22%', 1.6],
};
