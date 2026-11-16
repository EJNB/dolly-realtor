// Web app manifest, generated so the name comes from site.ts.
import type { APIRoute } from 'astro';

import { site } from '@/data/site';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: site.name,
      short_name: site.name,
      icons: [
        {
          src: '/favicon/web-app-manifest-192x192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/favicon/web-app-manifest-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
      // Brand navy and ivory (see --dt-navy and --dt-ivory).
      theme_color: '#001f3f',
      background_color: '#faf6ec',
      display: 'standalone',
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
