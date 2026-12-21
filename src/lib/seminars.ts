// Helpers for the past seminars in src/data/seminars.ts: their photos,
// dates and detail-page links.
import type { ImageMetadata } from 'astro';

import { routePath } from '@/data/routes';
import type { Seminar } from '@/data/seminars';
import { site } from '@/data/site';
import { t, type Lang } from '@/i18n';
import { eventIso } from '@/lib/events';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/events/seminars/*/*.webp',
  { eager: true },
);

export type SeminarImage = {
  src: ImageMetadata;
  alt: string;
  position: string;
};

/** The seminar's photos in display order; fails the build if one is missing. */
export function seminarPhotos(seminar: Seminar, lang: Lang): SeminarImage[] {
  if (!seminar.photos) return [];
  const { folder, items } = seminar.photos;
  return items.map((photo) => {
    const key = `/src/assets/events/seminars/${folder}/${photo.file}.webp`;
    const file = files[key];
    if (!file) throw new Error(`Missing seminar photo: ${key}`);
    return {
      src: file.default,
      alt: photo.alt[lang],
      position: photo.position ?? '50% 50%',
    };
  });
}

export function seminarHref(seminar: Seminar, lang: Lang): string {
  return `${routePath('events', lang)}${seminar.slug[lang]}/`;
}

const locale = (lang: Lang) => (lang === 'es' ? 'es-US' : 'en-US');

/** "5 de septiembre de 2026", or "octubre de 2018" when only the month is known. */
export function formatSeminarDate(date: string, lang: Lang): string {
  const monthOnly = date.length === 7;
  return new Date(`${monthOnly ? `${date}-01` : date}T12:00:00Z`)
    .toLocaleDateString(locale(lang), {
      timeZone: 'UTC',
      ...(monthOnly ? {} : { day: 'numeric' }),
      month: 'long',
      year: 'numeric',
    })
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function formatSeminarTime(time: string, lang: Lang): string {
  return new Date(`2000-01-01T${time}:00Z`).toLocaleTimeString(locale(lang), {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const absolute = (path: string) => new URL(path, site.url).href;

/** schema.org EducationEvent and breadcrumb for a seminar's page. */
export function seminarSchema(
  seminar: Seminar,
  lang: Lang,
  personId: string,
): Record<string, unknown>[] {
  const url = absolute(seminarHref(seminar, lang));
  const isOnline = seminar.format === 'virtual';
  return [
    {
      '@type': 'EducationEvent',
      name: seminar.title[lang],
      description: seminar.summary[lang],
      url,
      startDate: seminar.time
        ? eventIso(`${seminar.date}T${seminar.time}`)
        : seminar.date,
      eventStatus: 'https://schema.org/EventScheduled',
      ...(seminar.format && {
        eventAttendanceMode: {
          inPerson: 'https://schema.org/OfflineEventAttendanceMode',
          virtual: 'https://schema.org/OnlineEventAttendanceMode',
          hybrid: 'https://schema.org/MixedEventAttendanceMode',
        }[seminar.format],
      }),
      ...(seminar.city && {
        location: isOnline
          ? { '@type': 'VirtualLocation', url }
          : {
              '@type': 'Place',
              name: seminar.venue ?? seminar.city.en,
              address: seminar.city.en,
            },
      }),
      inLanguage: 'es',
      organizer: { '@id': personId },
      performer: { '@id': personId },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: t(lang, 'seo.home'), item: absolute(routePath('home', lang)) },
        {
          name: t(lang, 'seminars.eyebrow'),
          item: absolute(`${routePath('events', lang)}#seminars`),
        },
        { name: seminar.title[lang], item: url },
      ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
    },
  ];
}

export type SeminarStat = {
  key:
    | 'registered'
    | 'bought'
    | 'refinanced'
    | 'firstTimeBuyers'
    | 'inPerson'
    | 'online';
  value: string;
};

const STAT_ORDER: SeminarStat['key'][] = [
  'registered',
  'bought',
  'refinanced',
  'firstTimeBuyers',
  'inPerson',
  'online',
];

/** The seminar's stats in display order, most telling first. */
export function seminarStats(seminar: Seminar, lang: Lang): SeminarStat[] {
  const stats = seminar.stats;
  if (!stats) return [];
  const number = new Intl.NumberFormat(locale(lang));
  return STAT_ORDER.flatMap((key) => {
    const value = stats[key];
    if (value === undefined) return [];
    const plus = key === 'registered' && stats.registeredAtLeast ? '+' : '';
    return [{ key, value: `${number.format(value)}${plus}` }];
  });
}
