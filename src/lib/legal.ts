import { getCollection, type CollectionEntry } from 'astro:content';

import { getLocalizedPath, type Lang } from '@/i18n';

export type LegalEntry = CollectionEntry<'legal'>;
export type LegalGroup = LegalEntry['data']['group'];

// Display order of the Legal Center sections.
export const LEGAL_GROUPS: LegalGroup[] = [
  'privacy',
  'licensing',
  'transactions',
  'site-use',
];

export async function getLegalDocs(lang: Lang): Promise<LegalEntry[]> {
  const entries = await getCollection('legal', (e) => e.data.lang === lang);
  return entries.sort(
    (a, b) =>
      LEGAL_GROUPS.indexOf(a.data.group) - LEGAL_GROUPS.indexOf(b.data.group) ||
      a.data.order - b.data.order,
  );
}

export function legalPath(slug: string, lang: Lang): string {
  return getLocalizedPath(`/legal/${slug}/`, lang);
}
