// Single source of truth for Dolly's business data.
// Never hand-write her name or contact details elsewhere: import `site`.

export type Office = {
  key: 'florida' | 'kentucky';
  street: string;
  city: string;
  state: string;
  zip: string;
  mapUrl: string;
};

export type Phone = { display: string; href: string };

const phone = (display: string): Phone => ({
  display,
  href: `tel:+1${display.replace(/\D/g, '')}`,
});

export const site = {
  name: 'Dolly Torres',
  url: 'https://dolly.realtor',
  contact: {
    email: 'dolly@elitekyhomes.com',
    // Dolly's legal docs say 786-840-8082 by mistake; 784 is the real number.
    realEstatePhone: phone('784-840-8082'),
    mortgagePhone: phone('727-604-7707'),
    fax: '502-410-0525',
    offices: [
      {
        key: 'florida',
        street: '6577 Gunn Hwy',
        city: 'Tampa',
        state: 'FL',
        zip: '33625',
        mapUrl: 'https://maps.app.goo.gl/4riwDXD1d1DWV2q37',
      },
      {
        key: 'kentucky',
        street: '3240 Office Pointe Place, Suite 101',
        city: 'Louisville',
        state: 'KY',
        zip: '40220',
        mapUrl: 'https://maps.app.goo.gl/YeKgp2iCq1xtWvhR6',
      },
    ] satisfies Office[],
  },
} as const;
