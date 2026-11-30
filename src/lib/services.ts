// Real estate services from the `services` collection, per language.
import { getCollection, type CollectionEntry } from 'astro:content';

import { routePath, routes, type RouteKey } from '@/data/routes';
import type { Lang } from '@/i18n';

export type ServiceEntry = CollectionEntry<'services'>;

function assertRoute(key: string): RouteKey {
  if (!(key in routes)) throw new Error(`Unknown service route: ${key}`);
  return key as RouteKey;
}

export async function getServices(lang: Lang): Promise<ServiceEntry[]> {
  const entries = await getCollection(
    'services',
    (entry) => entry.data.lang === lang,
  );
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getServiceByKey(
  translationKey: string,
  lang: Lang,
): Promise<ServiceEntry> {
  const entry = (await getServices(lang)).find(
    (service) => service.data.translationKey === translationKey,
  );
  if (!entry) throw new Error(`Missing service ${translationKey} (${lang})`);
  return entry;
}

export function serviceRoute(entry: ServiceEntry): RouteKey {
  return assertRoute(entry.data.route);
}

export function serviceHref(entry: ServiceEntry, lang: Lang): string {
  return routePath(serviceRoute(entry), lang);
}

/** URL segment of a detail page: '/primera-casa/' → 'primera-casa'. */
export function serviceSlug(entry: ServiceEntry, lang: Lang): string {
  const path = serviceHref(entry, lang);
  const prefix = lang === 'en' ? '/en/' : '/';
  return path.slice(prefix.length).replace(/\/$/, '');
}
