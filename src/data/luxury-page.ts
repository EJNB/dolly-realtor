// Copy for /luxury-collection/ and /en/luxury-collection/. The old page had
// the same paragraph for every client type; this copy is new, in Dolly's voice.
import type { Lang } from '@/i18n';

export type LuxurySegmentKey =
  | 'influencers'
  | 'artists'
  | 'professionals'
  | 'politicians'
  | 'investors';

export type LuxurySegment = {
  key: LuxurySegmentKey;
  // Section anchor; the Spanish ones keep the old WordPress anchors.
  anchor: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
};

export type LuxuryPage = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string; cta: string };
  promise: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  segmentsNav: string;
  segments: LuxurySegment[];
  financing: {
    eyebrow: string;
    title: string;
    body: string;
    items: string[];
    cta: string;
  };
  closing: { title: string; body: string; cta: string };
};

export const luxuryPage: Record<Lang, LuxuryPage> = {
  es: {
    meta: {
      title: 'Luxury Collection: bienes raíces de lujo con discreción | {name}',
      description:
        'Bienes raíces de lujo en Florida y Kentucky para influencers, artistas, profesionales, figuras públicas e inversionistas internacionales. Búsqueda privada y financiamiento jumbo con {name}.',
    },
    hero: {
      eyebrow: 'Luxury Collection',
      title:
        'Tu próxima propiedad de lujo, con la discreción que tu vida exige.',
      intro:
        'Acompaño a influencers, artistas, profesionales, figuras públicas e inversionistas internacionales a comprar y vender propiedades exclusivas en Florida y Kentucky, con una búsqueda privada y un trato reservado de principio a fin.',
      cta: 'Agenda una cita privada',
    },
    promise: {
      eyebrow: 'Cómo trabajo',
      title: 'Un servicio a la medida de tu agenda y de tu privacidad.',
      items: [
        {
          title: 'Confidencialidad',
          body: 'Tu búsqueda, tus datos y tus visitas se manejan con reserva, y solo compartimos lo necesario con quien debe saberlo.',
        },
        {
          title: 'Visitas privadas',
          body: 'Coordino las visitas en horarios discretos y, cuando conviene, hago una primera visita por video para ahorrarte tiempo.',
        },
        {
          title: 'Oportunidades fuera del mercado',
          body: 'Cuando existen, te presento propiedades que no se publican, gracias a mi red de agentes y propietarios.',
        },
        {
          title: 'Casa y financiamiento, juntos',
          body: 'Como también soy oficial de préstamos hipotecarios, coordinamos el financiamiento jumbo con Torres & Co. Lending sin cambiar de asesora.',
        },
      ],
    },
    segmentsNav: 'Para quién es',
    segments: [
      {
        key: 'influencers',
        anchor: 'influencer',
        eyebrow: 'Influencers',
        title: 'Un hogar que protege tu marca y tu privacidad.',
        body: 'Tu casa puede ser tu estudio, tu set y tu refugio. Busco propiedades con buena luz, espacios versátiles y la privacidad que necesitas para separar tu vida de tu contenido.',
        points: [
          'Espacios pensados para crear contenido',
          'Comunidades con acceso controlado',
          'Venta privada, sin anuncios públicos, si lo prefieres',
        ],
      },
      {
        key: 'artists',
        anchor: 'artista',
        eyebrow: 'Artistas',
        title: 'Espacios para crear, lejos de los reflectores.',
        body: 'Entre giras, grabaciones y presentaciones, tu casa tiene que darte calma. Te ayudo a encontrar el lugar donde descansar y crear, con un proceso que se adapta a tu agenda.',
        points: [
          'Estudios, salas de ensayo y espacios amplios',
          'Visitas coordinadas con tu equipo',
          'Trato directo y reservado',
        ],
      },
      {
        key: 'professionals',
        anchor: 'profesionales',
        eyebrow: 'Profesionales exitosos',
        title: 'Tu próxima casa o inversión, con estrategia.',
        body: 'Médicos, abogados, ejecutivos y empresarios tienen poco tiempo y decisiones grandes. Hago el trabajo de búsqueda y análisis para que tú solo veas las opciones que de verdad valen la pena.',
        points: [
          'Selección previa de propiedades',
          'Análisis de valor y de reventa',
          'Financiamiento jumbo o basado en activos',
        ],
      },
      {
        key: 'politicians',
        anchor: 'politicos',
        eyebrow: 'Figuras públicas',
        title: 'Discreción total en cada paso.',
        body: 'Para quienes tienen un cargo o una vida pública, la discreción no es un extra, es la base. Cuido cada detalle de la compra o la venta para que tu información no salga de quien la necesita.',
        points: [
          'Manejo reservado de tus datos',
          'Visitas privadas, sin anuncios',
          'Coordinación con tu equipo legal',
        ],
      },
      {
        key: 'investors',
        anchor: 'inversionistas',
        eyebrow: 'Inversionistas internacionales',
        title: 'Compra en Estados Unidos desde cualquier país.',
        body: 'Si vives fuera de Estados Unidos, te acompaño a comprar en Florida o Kentucky: desde elegir la zona y la propiedad hasta el financiamiento para extranjeros y el cierre, en español o en inglés.',
        points: [
          'Visitas por video y firma a distancia cuando se permite',
          'Préstamos para extranjeros (Foreign National)',
          'Análisis de renta y retorno',
        ],
      },
    ],
    financing: {
      eyebrow: 'Financiamiento de lujo',
      title: 'Préstamos pensados para propiedades de alto valor.',
      body: 'A través de Torres & Co. Lending puedo ayudarte a revisar opciones para propiedades por encima de los límites convencionales.',
      items: [
        'Préstamos Jumbo y Super Jumbo',
        'Jumbo basado en activos',
        'Préstamos para extranjeros (Foreign National)',
        'Jumbo para segunda casa e inversión',
      ],
      cta: 'Ver programas Jumbo',
    },
    closing: {
      title: 'Hablemos en privado.',
      body: 'Cuéntame qué buscas y lo conversamos con calma, en el horario y el canal que prefieras.',
      cta: 'Agenda una cita privada',
    },
  },
  en: {
    meta: {
      title: 'Luxury Collection: Discreet Luxury Real Estate | {name}',
      description:
        'Luxury real estate in Florida and Kentucky for influencers, artists, professionals, public figures and international investors. Private search and jumbo financing with {name}.',
    },
    hero: {
      eyebrow: 'Luxury Collection',
      title:
        'Your next luxury property, with the discretion your life requires.',
      intro:
        'I guide influencers, artists, professionals, public figures and international investors through buying and selling exclusive properties in Florida and Kentucky, with a private search and discreet service from start to finish.',
      cta: 'Book a private meeting',
    },
    promise: {
      eyebrow: 'How I work',
      title: 'Service built around your schedule and your privacy.',
      items: [
        {
          title: 'Confidentiality',
          body: 'Your search, your details and your showings are handled discreetly, and we only share what is needed with those who need it.',
        },
        {
          title: 'Private showings',
          body: 'I schedule showings at discreet times and, when it helps, do a first walkthrough by video to save you time.',
        },
        {
          title: 'Off-market opportunities',
          body: 'When they exist, I bring you properties that are not publicly listed, through my network of agents and owners.',
        },
        {
          title: 'Home and financing, together',
          body: 'Because I am also a loan originator, we coordinate jumbo financing with Torres & Co. Lending without changing advisors.',
        },
      ],
    },
    segmentsNav: 'Who it is for',
    segments: [
      {
        key: 'influencers',
        anchor: 'influencers',
        eyebrow: 'Influencers',
        title: 'A home that protects your brand and your privacy.',
        body: 'Your home can be your studio, your set and your retreat. I look for properties with good light, versatile spaces and the privacy you need to keep your life apart from your content.',
        points: [
          'Spaces designed for content creation',
          'Gated communities',
          'Private sales with no public listing, if you prefer',
        ],
      },
      {
        key: 'artists',
        anchor: 'artists',
        eyebrow: 'Artists',
        title: 'Spaces to create, away from the spotlight.',
        body: 'Between tours, recordings and shows, your home has to give you calm. I help you find the place to rest and create, with a process that adapts to your schedule.',
        points: [
          'Studios, rehearsal rooms and open spaces',
          'Showings coordinated with your team',
          'Direct, discreet service',
        ],
      },
      {
        key: 'professionals',
        anchor: 'professionals',
        eyebrow: 'Successful professionals',
        title: 'Your next home or investment, with a strategy.',
        body: 'Doctors, attorneys, executives and business owners have little time and big decisions. I do the search and the analysis so you only see the options that are truly worth it.',
        points: [
          'A pre-screened shortlist',
          'Value and resale analysis',
          'Jumbo or asset-based financing',
        ],
      },
      {
        key: 'politicians',
        anchor: 'politicians',
        eyebrow: 'Public figures',
        title: 'Complete discretion at every step.',
        body: 'For those in office or in public life, discretion is not an extra, it is the foundation. I take care of every detail of the purchase or sale so your information stays with those who need it.',
        points: [
          'Discreet handling of your information',
          'Private showings, no listings',
          'Coordination with your legal team',
        ],
      },
      {
        key: 'investors',
        anchor: 'investors',
        eyebrow: 'International investors',
        title: 'Buy in the United States from anywhere.',
        body: 'If you live outside the United States, I guide you through buying in Florida or Kentucky: from choosing the area and the property to foreign national financing and closing, in English or Spanish.',
        points: [
          'Video tours and remote signing where allowed',
          'Foreign national loans',
          'Rental and return analysis',
        ],
      },
    ],
    financing: {
      eyebrow: 'Luxury financing',
      title: 'Loans designed for high-value properties.',
      body: 'Through Torres & Co. Lending I can help you review options for properties above conforming loan limits.',
      items: [
        'Jumbo and super jumbo loans',
        'Asset-based jumbo',
        'Foreign national loans',
        'Jumbo for second homes and investment',
      ],
      cta: 'See jumbo programs',
    },
    closing: {
      title: 'Let’s talk privately.',
      body: 'Tell me what you are looking for and we will talk it through calmly, at the time and on the channel you prefer.',
      cta: 'Book a private meeting',
    },
  },
};
