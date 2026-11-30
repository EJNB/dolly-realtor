import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const isoDate = z
  .string()
  .or(z.date())
  .transform((val) => new Date(val).toISOString().slice(0, 10));

const caseStudies = defineCollection({
  loader: glob({
    base: './src/content/case-studies',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    id: z.string(),
    sector: z.string(),
    practice: z.string(),
    outcome: z.string(),
    metric: z.string(),
    metricLabel: z.string(),
    forum: z.string(),
    year: z.string(),
    date: isoDate,
    image: z.string(),
    pinned: z.boolean().optional(),
    testimonial: z
      .object({
        quote: z.string(),
        author: z.string(),
        role: z.string(),
        avatar: z.string().optional(),
      })
      .optional(),
  }),
});

// Real estate services: the /servicios/ grid and one detail page per entry.
// Each Spanish entry has an English twin with the same translationKey.
const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(['es', 'en']),
      translationKey: z.string(),
      // Key in src/data/routes.ts; the detail page is served there.
      route: z.string(),
      group: z.enum(['buy', 'sell']),
      order: z.number(),
      icon: z.string(),
      name: z.string(),
      tagline: z.string(),
      description: z.string(),
      image: image(),
      imageAlt: z.string(),
      imagePosition: z.string().default('50% 50%'),
      highlights: z.array(z.string()),
      // Guides already have their own page, so they only appear in the grid.
      detailPage: z.boolean().default(true),
      form: z.enum(['buyer', 'seller']).optional(),
      // False for educational pages that reuse the layout (investment
      // resources): they stay out of the services grid and "other services".
      listed: z.boolean().default(true),
    }),
});

// Seminars and workshops. Upcoming vs. past is decided at build time, so
// the site must be rebuilt after an event date passes.
const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    lang: z.enum(['es', 'en']),
    translationKey: z.string(),
    title: z.string(),
    // Local start and end, e.g. 2026-04-07T18:00 (Eastern time).
    start: z.string(),
    end: z.string().optional(),
    audience: z.enum(['investors', 'firstTimeBuyers', 'general']),
    format: z.enum(['inPerson', 'virtual', 'hybrid']),
    venue: z
      .object({
        name: z.string(),
        address: z.string(),
        mapUrl: z.url().optional(),
      })
      .optional(),
    summary: z.string(),
    topics: z.array(z.string()).default([]),
    // Ticket or RSVP page; opens in a new tab.
    registrationUrl: z.url().optional(),
    priceNote: z.string().optional(),
  }),
});

const legal = defineCollection({
  loader: glob({ base: './src/content/legal', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    group: z.enum(['privacy', 'licensing', 'transactions', 'site-use']),
    order: z.number(),
    effectiveDate: isoDate.optional(),
    lastUpdated: isoDate.optional(),
    lang: z.enum(['es', 'en']),
    translationKey: z.string(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
  services,
  events,
  legal,
};
