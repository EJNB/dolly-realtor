// Single source of truth for Dolly's business data.
// Never hand-write her name or contact details elsewhere: import `site`.
import type { SocialNetwork } from '@/components/icons/social-icons';

export type Office = {
  key: 'florida' | 'kentucky';
  street: string;
  city: string;
  state: string;
  zip: string;
  mapUrl: string;
  // Exact pin from mapUrl (Google's !3d/!4d values), used by the map embeds.
  coordinates: { lat: number; lng: number };
};

export type Phone = { display: string; href: string };

const phone = (display: string): Phone => ({
  display,
  href: `tel:+1${display.replace(/\D/g, '')}`,
});

export const site = {
  name: 'Dolly Torres',
  url: 'https://dolly.realtor',
  markets: [
    'Tampa',
    'Miami',
    'Jacksonville',
    'Orlando',
    'Sarasota',
    'Louisville',
  ],
  contact: {
    email: 'dolly@elitekyhomes.com',
    // Dolly's legal docs say 786-840-8082 by mistake; 784 is the real number.
    realEstatePhone: phone('784-840-8082'),
    mortgagePhone: phone('727-604-7707'),
    fax: '502-410-0525',
    hours: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
    offices: [
      {
        key: 'florida',
        street: '6577 Gunn Hwy',
        city: 'Tampa',
        state: 'FL',
        zip: '33625',
        mapUrl: 'https://maps.app.goo.gl/4riwDXD1d1DWV2q37',
        coordinates: { lat: 28.0659427, lng: -82.5616739 },
      },
      {
        key: 'kentucky',
        street: '3240 Office Pointe Place, Suite 101',
        city: 'Louisville',
        state: 'KY',
        zip: '40220',
        mapUrl: 'https://maps.app.goo.gl/YeKgp2iCq1xtWvhR6',
        coordinates: { lat: 38.2010388, lng: -85.6034782 },
      },
    ] satisfies Office[],
  },
  // Google Business Profile, read at build time for the rating and review
  // count ("Dolly Torres, Mortgage Broker & Real Estate Expert").
  googlePlaceId: 'ChIJWValOwugaYgRn9K7hmTHA_s',
  // YouTube channel (@LaRealtorDollyTorres), read at build time for /videos/.
  youtubeChannelId: 'UCtHerJ0pxwWcIYHzFnzDh8g',
  // CRM booking calendar (link.crmvo.com), embedded on the book-a-consultation
  // page; form_embed.js resizes the iframe to its content.
  booking: {
    widgetUrl: 'https://link.crmvo.com/widget/booking/JLrpzittDVHW5qZNghqG',
    embedScript: 'https://link.crmvo.com/js/form_embed.js',
    // Element id from the CRM's embed code.
    iframeId: 'Sfev0Q9R8M0ejrQ9qVG4_1709538477236',
  },
  // From "Website Footer - Dolly.docx" (July 15, 2026).
  licenses: {
    realEstate: {
      company: 'Elite KY Homes, LLC',
      managingBroker: 'Dolly Torres',
      kentuckyLicense: '241519',
      floridaBrokerLicense: 'BK3543633',
      floridaCorporationLicense: 'CQ1065957',
      nrdsId: '430017535',
      states: ['Florida', 'Kentucky'],
    },
    mortgage: {
      company: 'Torres & Co. Lending',
      originatorNmls: '434843',
      companyNmls: '2736702',
      states: ['California', 'Florida', 'Indiana', 'Kentucky', 'Texas'],
      // Online pre-approval application, under Dolly's NMLS ID.
      preApprovalUrl: 'https://torres.my1003app.com/434843/register',
      // Torres & Co. Lending's reverse mortgage site.
      reverseMortgageUrl: 'https://reversemortgage.torresnc.com/',
    },
  },
  social: [
    {
      network: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/DollyTorresOfficial',
    },
    {
      network: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/larealtordollytorres',
    },
    {
      network: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@LaRealtorDollyTorres',
    },
    {
      network: 'tiktok',
      label: 'TikTok',
      url: 'https://www.tiktok.com/@larealtordollytorres',
    },
    {
      network: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/dolly-torres-55379492',
    },
    {
      network: 'google',
      label: 'Google',
      url: 'https://share.google/Ns3OSqruu8MuPp7cw',
    },
  ] satisfies { network: SocialNetwork; label: string; url: string }[],
} as const;
