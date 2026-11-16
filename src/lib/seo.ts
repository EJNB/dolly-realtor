// SEO helpers: share images and Schema.org JSON-LD built from data/site.ts,
// so no name, phone or address is ever written by hand in a page.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

import { awards } from '@/data/awards';
import { routePath, type RouteKey } from '@/data/routes';
import { type Office, site } from '@/data/site';
import { t, type Lang } from '@/i18n';

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

type JsonLd = Record<string, unknown>;

const OG_SIZE = { width: 1200, height: 630 };

const absolute = (path: string) => new URL(path, site.url).href;

/** Replaces {name}, {realEstatePhone} and {mortgagePhone} in a translated string. */
export function fillSite(text: string): string {
  return text
    .replace('{name}', site.name)
    .replace('{realEstatePhone}', site.contact.realEstatePhone.display)
    .replace('{mortgagePhone}', site.contact.mortgagePhone.display);
}

/**
 * Serves a share image at the 1200×630 Open Graph size, as a JPEG every network
 * accepts. Pass a photo already framed for that ratio (see src/assets/og/).
 */
export async function ogImage(
  src: ImageMetadata,
  alt: string,
): Promise<SeoImage> {
  const image = await getImage({
    src,
    ...OG_SIZE,
    fit: 'cover',
    format: 'jpg',
    quality: 82,
  });
  return { url: image.src, ...OG_SIZE, alt };
}

/** hreflang map for a route: { es: '/nosotros/', en: '/en/about/' }. */
export function alternatesFor(route: RouteKey): Record<Lang, string> {
  return { es: routePath(route, 'es'), en: routePath(route, 'en') };
}

// ---------- Schema.org entities (linked by @id) ----------

const PERSON_ID = `${site.url}/#dolly-torres`;
const MORTGAGE_ID = `${site.url}/#torres-co-lending`;
const officeId = (office: Office) => `${site.url}/#office-${office.key}`;

const postalAddress = (office: Office) => ({
  '@type': 'PostalAddress',
  streetAddress: office.street,
  addressLocality: office.city,
  addressRegion: office.state,
  postalCode: office.zip,
  addressCountry: 'US',
});

const openingHours = () => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: site.contact.hours.days.map((d) => `https://schema.org/${d}`),
  opens: site.contact.hours.opens,
  closes: site.contact.hours.closes,
});

export function personSchema(lang: Lang, imageUrl?: string): JsonLd {
  const { licenses, contact } = site;
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.name,
    jobTitle: t(lang, 'seo.jobTitle'),
    url: absolute(routePath('about', lang)),
    ...(imageUrl && { image: absolute(imageUrl) }),
    email: contact.email,
    telephone: contact.realEstatePhone.href.replace('tel:', ''),
    knowsLanguage: ['es', 'en'],
    worksFor: [
      ...contact.offices.map((office) => ({ '@id': officeId(office) })),
      { '@id': MORTGAGE_ID },
    ],
    identifier: [
      {
        '@type': 'PropertyValue',
        name: 'NMLS',
        value: licenses.mortgage.originatorNmls,
      },
      {
        '@type': 'PropertyValue',
        name: 'NRDS ID',
        value: licenses.realEstate.nrdsId,
      },
    ],
    award: awards.map(
      (a) => `${a.title[lang]}${a.org ? `, ${a.org}` : ''} (${a.year})`,
    ),
    sameAs: site.social.map((s) => s.url),
  };
}

export function officeSchema(lang: Lang, office: Office): JsonLd {
  const { contact, licenses } = site;
  return {
    '@type': 'RealEstateAgent',
    '@id': officeId(office),
    name: `${licenses.realEstate.company} · ${office.city}`,
    url: absolute(routePath('contact', lang)),
    image: absolute('/logo/dolly-torres-lockup.svg'),
    telephone: contact.realEstatePhone.href.replace('tel:', ''),
    email: contact.email,
    address: postalAddress(office),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: office.coordinates.lat,
      longitude: office.coordinates.lng,
    },
    hasMap: office.mapUrl,
    openingHoursSpecification: openingHours(),
    founder: { '@id': PERSON_ID },
    areaServed: site.markets.map((city) => ({ '@type': 'City', name: city })),
    knowsLanguage: ['es', 'en'],
  };
}

export function mortgageSchema(): JsonLd {
  const { contact, licenses } = site;
  return {
    '@type': 'FinancialService',
    '@id': MORTGAGE_ID,
    name: licenses.mortgage.company,
    url: site.url,
    telephone: contact.mortgagePhone.href.replace('tel:', ''),
    faxNumber: contact.fax,
    email: contact.email,
    address: postalAddress(contact.offices[0]),
    identifier: {
      '@type': 'PropertyValue',
      name: 'Company NMLS',
      value: licenses.mortgage.companyNmls,
    },
    areaServed: licenses.mortgage.states.map((state) => ({
      '@type': 'State',
      name: state,
    })),
    founder: { '@id': PERSON_ID },
  };
}

export function breadcrumbSchema(
  lang: Lang,
  page: { name: string; route: RouteKey },
): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t(lang, 'seo.home'),
        item: absolute(routePath('home', lang)),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.name,
        item: absolute(routePath(page.route, lang)),
      },
    ],
  };
}

/** Wraps entities in one @graph document. */
export function graph(...nodes: JsonLd[]): JsonLd {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
