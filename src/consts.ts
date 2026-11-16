// Site-wide <head> defaults. Pages pass their own title, description and image;
// these values are only the fallback. Dolly's business data lives in data/site.ts.
import { site } from '@/data/site';

export const SITE_NAME = site.name;
export const SITE_TITLE = `${site.name} | Bienes raíces e hipotecas en Florida y Kentucky`;
export const SITE_DESCRIPTION =
  'Broker, REALTOR® y originadora de préstamos hipotecarios. Compra, venta y financiamiento de casas en Tampa, Miami, Orlando, Jacksonville, Sarasota y Louisville.';

export const SITE_METADATA = {
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  author: site.name,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      {
        url: '/favicon/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon/favicon.ico' }],
  },
  manifest: '/favicon/site.webmanifest',
  openGraph: {
    siteName: SITE_NAME,
    // Default share image (brand lockup on navy) for pages without their own.
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${site.name} | ${site.licenses.realEstate.company} · ${site.licenses.mortgage.company}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

// Open Graph locale per site language.
export const OG_LOCALES = { es: 'es_US', en: 'en_US' } as const;
