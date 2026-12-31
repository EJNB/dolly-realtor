// Site routes per language: the single place to change a slug.
// Spanish keeps the old WordPress slugs where they exist (/compradores/, /vendedores/...).
// TODO: most of these pages are not built yet; confirm the new slugs before launch.
import type { Lang } from '@/i18n';

export const routes = {
  home: { es: '/', en: '/en/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  services: { es: '/servicios/', en: '/en/services/' },
  buyers: { es: '/compradores/', en: '/en/buyers/' },
  firstHome: { es: '/primera-casa/', en: '/en/first-time-buyers/' },
  sellers: { es: '/vendedores/', en: '/en/sellers/' },
  homeValuation: { es: '/valoracion-de-casa/', en: '/en/home-valuation/' },
  // Hidden until Dolly sends new content: its pages and links were removed,
  // but LuxuryPage.astro and data/luxury-page.ts are kept to bring it back.
  luxury: { es: '/luxury-collection/', en: '/en/luxury-collection/' },
  investmentResources: {
    es: '/recursos-para-inversionistas/',
    en: '/en/investment-resources/',
  },
  investment: { es: '/inversion/', en: '/en/investment-properties/' },
  newConstruction: { es: '/construccion-nueva/', en: '/en/new-construction/' },
  loanPrograms: {
    es: '/hipotecas/programas-de-prestamo/',
    en: '/en/mortgage/loan-programs/',
  },
  calculators: {
    es: '/hipotecas/calculadoras/',
    en: '/en/mortgage/calculators/',
  },
  videos: { es: '/videos/', en: '/en/videos/' },
  events: { es: '/eventos/', en: '/en/events/' },
  // Clients and testimonials share one page, on the old /clientes/ slug.
  clients: { es: '/clientes/', en: '/en/clients/' },
  consultation: { es: '/agendar-cita/', en: '/en/book-a-consultation/' },
  vipList: { es: '/propiedades-vip/', en: '/en/vip-properties/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function routePath(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/**
 * A site route, a section of one (`hash` is the section id, the same in both
 * languages), or an external page that opens in a new tab.
 */
export type LinkTarget =
  | RouteKey
  | { route: RouteKey; hash: string }
  | { url: string };

export function isExternal(target: LinkTarget): target is { url: string } {
  return typeof target !== 'string' && 'url' in target;
}

/** href, plus target/rel for external pages, ready to spread on an <a>. */
export function linkAttrs(target: LinkTarget, lang: Lang) {
  if (isExternal(target)) {
    return { href: target.url, target: '_blank', rel: 'noopener' };
  }
  if (typeof target === 'string') return { href: routePath(target, lang) };
  return { href: `${routePath(target.route, lang)}#${target.hash}` };
}

// Pages whose hero is a dark photo, so the header starts in its light style.
// Every service page (and the buying and selling guides) opens on a photo.
const DARK_HERO_ROUTES: RouteKey[] = [
  'home',
  'luxury',
  'buyers',
  'sellers',
  'firstHome',
  'newConstruction',
  'investment',
  'homeValuation',
  'investmentResources',
  'calculators',
  'loanPrograms',
  'videos',
  'clients',
];

// Routes whose subpages open on a dark hero (each seminar's page).
const DARK_HERO_SECTIONS: RouteKey[] = ['events'];

/** True on a page with a dark hero, in any language. */
export function hasDarkHero(pathname: string): boolean {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const paths = (key: RouteKey) => Object.values(routes[key]) as string[];
  return (
    DARK_HERO_ROUTES.some((key) => paths(key).includes(path)) ||
    DARK_HERO_SECTIONS.some((key) =>
      paths(key).some((base) => path.startsWith(base) && path !== base),
    )
  );
}
