// Site routes per language: the single place to change a slug.
// Spanish keeps the old WordPress slugs where they exist (/compradores/, /vendedores/...).
// TODO: most of these pages are not built yet; confirm the new slugs before launch.
import type { Lang } from '@/i18n';

export const routes = {
  home: { es: '/', en: '/en/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  buyers: { es: '/compradores/', en: '/en/buyers/' },
  firstHome: { es: '/primera-casa/', en: '/en/first-time-buyers/' },
  sellers: { es: '/vendedores/', en: '/en/sellers/' },
  homeValuation: { es: '/valoracion-de-casa/', en: '/en/home-valuation/' },
  luxury: { es: '/luxury-collection/', en: '/en/luxury-collection/' },
  investment: { es: '/inversion/', en: '/en/investment-properties/' },
  newConstruction: { es: '/construccion-nueva/', en: '/en/new-construction/' },
  relocation: { es: '/reubicacion/', en: '/en/relocation/' },
  mortgage: { es: '/hipotecas/', en: '/en/mortgage/' },
  preApproval: {
    es: '/hipotecas/preaprobacion/',
    en: '/en/mortgage/pre-approval/',
  },
  refinance: {
    es: '/hipotecas/refinanciamiento/',
    en: '/en/mortgage/refinance/',
  },
  loanPrograms: {
    es: '/hipotecas/programas-de-prestamo/',
    en: '/en/mortgage/loan-programs/',
  },
  calculators: {
    es: '/hipotecas/calculadoras/',
    en: '/en/mortgage/calculators/',
  },
  blog: { es: '/blog/', en: '/en/blog/' },
  videos: { es: '/videos/', en: '/en/videos/' },
  guides: { es: '/guias/', en: '/en/guides/' },
  events: { es: '/eventos/', en: '/en/events/' },
  faq: { es: '/preguntas-frecuentes/', en: '/en/faq/' },
  // Clients and testimonials share one page, on the old /clientes/ slug.
  clients: { es: '/clientes/', en: '/en/clients/' },
  consultation: { es: '/agendar-cita/', en: '/en/book-a-consultation/' },
  vipList: { es: '/propiedades-vip/', en: '/en/vip-properties/' },
  sitemap: { es: '/mapa-del-sitio/', en: '/en/sitemap/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function routePath(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/** True on the Home page in any language (it has a dark hero). */
export function isHomePath(pathname: string): boolean {
  return (Object.values(routes.home) as string[]).includes(pathname);
}
