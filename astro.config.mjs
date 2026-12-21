// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField, fontProviders } from 'astro/config';

// https://astro.build/config
// Absolute URLs (canonical, share image) follow the domain being served: the
// Vercel production domain until dolly.realtor points here, then dolly.realtor.
// SITE_URL overrides both.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://dolly.realtor');

export default defineConfig({
  site: siteUrl,
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [mdx(), sitemap(), react()],
  // Pages stay static; only the form action (src/actions) runs on Vercel.
  adapter: vercel(),

  env: {
    schema: {
      // Places API (New) key for Dolly's Google rating; read at build time.
      GOOGLE_PLACES_API_KEY: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      // Only the real domain is indexed: test deploys (vercel.app, previews)
      // and local builds get noindex unless this is set to true.
      SITE_INDEXABLE: envField.boolean({
        context: 'server',
        access: 'public',
        default: false,
      }),
      // ZeptoMail (Zoho) API token, "Zoho-enczapikey ...", for the forms.
      ZEPTOMAIL_TOKEN: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      // Sender address on a domain verified in ZeptoMail.
      ZEPTOMAIL_FROM: envField.string({
        context: 'server',
        access: 'secret',
        default: 'noreply@dolly.realtor',
      }),
    },
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Geist',
      cssVariable: '--font-geist-sans',
      weights: ['300', '400', '500', '600', '700'],
    },
    {
      provider: fontProviders.google(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      weights: ['400', '500'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
