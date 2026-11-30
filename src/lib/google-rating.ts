// Dolly's Google rating, fetched once per build from Places API (New).
// GOOGLE_PLACES_API_KEY stays server-side: it is only read during the build.
// Any failure returns null so the page renders without the badge.
import { GOOGLE_PLACES_API_KEY } from 'astro:env/server';

import { site } from '@/data/site';

export type GoogleRating = {
  rating: number;
  count: number;
  mapsUrl: string;
};

let cached: Promise<GoogleRating | null> | undefined;

async function fetchRating(): Promise<GoogleRating | null> {
  const key = GOOGLE_PLACES_API_KEY;
  if (!key) return null;
  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${site.googlePlaceId}`,
      {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri',
        },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (typeof data.rating !== 'number') return null;
    return {
      rating: data.rating,
      count: data.userRatingCount ?? 0,
      mapsUrl: data.googleMapsUri,
    };
  } catch {
    return null;
  }
}

// Only a successful result is reused, so a failed call is retried.
export async function getGoogleRating(): Promise<GoogleRating | null> {
  cached ??= fetchRating();
  const rating = await cached;
  if (!rating) cached = undefined;
  return rating;
}
