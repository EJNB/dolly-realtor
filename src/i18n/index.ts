import { en, type UiKey } from './ui.en';
import { es } from './ui.es';

export type { UiKey };

export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'es';

const dictionaries: Record<Lang, Record<UiKey, string>> = { es, en };

export function t(lang: Lang, key: UiKey): string {
  return dictionaries[lang][key];
}

/** Prefixes a site path with the locale; Spanish is served from the root. */
export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

export function formatLongDate(date: string, lang: Lang): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    lang === 'es' ? 'es-US' : 'en-US',
    { month: 'long', day: 'numeric', year: 'numeric' },
  );
}
