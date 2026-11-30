// Seminars from the `events` collection. Times are Eastern (Tampa and
// Louisville), stored without offset, e.g. 2026-04-07T18:00.
import { getCollection, type CollectionEntry } from 'astro:content';

import type { Lang } from '@/i18n';

export type EventEntry = CollectionEntry<'events'>;

const TIME_ZONE = 'America/New_York';

// Current Eastern wall time in the same YYYY-MM-DDTHH:mm shape as `start`.
function easternNow(): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

/** Splits events at build time: upcoming soonest first, past newest first. */
export async function getEvents(lang: Lang) {
  const entries = await getCollection('events', (e) => e.data.lang === lang);
  const now = easternNow();
  const isPast = (e: EventEntry) => (e.data.end ?? e.data.start) < now;
  const byStart = (a: EventEntry, b: EventEntry) =>
    a.data.start.localeCompare(b.data.start);
  return {
    upcoming: entries.filter((e) => !isPast(e)).sort(byStart),
    past: entries.filter(isPast).sort((a, b) => byStart(b, a)),
  };
}

// Wall-clock parts read as UTC, so formatting never shifts the date.
const asUtc = (local: string) => new Date(`${local}:00Z`);

export function formatEventDate(start: string, lang: Lang): string {
  return asUtc(start).toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatEventTime(
  start: string,
  end: string | undefined,
  lang: Lang,
): string {
  const format = (value: string) =>
    asUtc(value).toLocaleTimeString(lang === 'es' ? 'es-US' : 'en-US', {
      timeZone: 'UTC',
      hour: 'numeric',
      minute: '2-digit',
    });
  return end ? `${format(start)} – ${format(end)}` : format(start);
}

/** ISO 8601 with the Eastern offset of that date, for schema.org Event. */
export function eventIso(local: string): string {
  const offset = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    timeZoneName: 'longOffset',
  })
    .formatToParts(new Date(`${local}:00Z`))
    .find((part) => part.type === 'timeZoneName')
    ?.value.replace('GMT', '');
  return `${local}:00${offset || '-05:00'}`;
}
