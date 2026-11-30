// Copy for /eventos/ and /en/events/: seminar formats, speaking and the form.
// The investor topics follow larealtordolly.com, rewritten for this site.
import type { Lang } from '@/i18n';

export type EventFormat = {
  key: 'investors' | 'firstTimeBuyers';
  eyebrow: string;
  title: string;
  summary: string;
  topics: string[];
  note: string;
};

export type EventsPage = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    formCta: string;
    speakingCta: string;
  };
  upcoming: { title: string; emptyTitle: string; emptyBody: string };
  formats: { eyebrow: string; title: string; items: EventFormat[] };
  past: { title: string };
  speaking: {
    eyebrow: string;
    title: string;
    body: string;
    topicsTitle: string;
    topics: string[];
    audiencesTitle: string;
    audiences: string[];
  };
  form: { eyebrow: string; title: string; intro: string };
};

export const eventsPage: Record<Lang, EventsPage> = {
  es: {
    meta: {
      title: 'Seminarios de bienes raíces y conferencias | {name}',
      description:
        'Seminarios para inversionistas y talleres para comprar tu primera casa, en persona y por Zoom. Invita a {name} a dar una conferencia en tu empresa u organización.',
    },
    hero: {
      eyebrow: 'Conferencias y eventos',
      title: 'Aprende bienes raíces en vivo, con preguntas reales.',
      intro:
        'De vez en cuando organizo seminarios para inversionistas y talleres para quienes compran su primera casa, con expertos invitados en impuestos, financiamiento y leyes. También doy conferencias en empresas, iglesias y organizaciones.',
      formCta: 'Avísame del próximo evento',
      speakingCta: 'Invita a Dolly a hablar',
    },
    upcoming: {
      title: 'Próximos eventos',
      emptyTitle: 'Estamos preparando el próximo seminario.',
      emptyBody: 'Déjame tus datos y te aviso en cuanto abramos los registros.',
    },
    formats: {
      eyebrow: 'Formatos',
      title: 'Dos seminarios, dos momentos de tu camino.',
      items: [
        {
          key: 'investors',
          eyebrow: 'Para inversionistas',
          title: 'Seminario de inversión en bienes raíces',
          summary:
            'Para profesionales que quieren crecer y proteger su patrimonio con bienes raíces, sin importar si es su primera inversión o la décima.',
          topics: [
            'Bolsa vs. bienes raíces: control, retorno y estabilidad',
            'Estrategias fiscales con una CPA',
            'Cómo analizar una propiedad y qué números importan',
            'Rentas de corto y largo plazo',
            'Financiamiento tradicional, SBA y hard money',
            'Remodelaciones que suben el valor y las que no',
            'Cómo armar tu equipo: CPA, abogado, contratista y agente',
            'Propiedades fuera del mercado',
            'Preguntas en vivo y networking',
          ],
          note: 'En persona y por Zoom, con un panel de expertos invitados.',
        },
        {
          key: 'firstTimeBuyers',
          eyebrow: 'Para primera casa',
          title: 'Taller para comprar tu primera casa',
          summary:
            'Para quienes rentan hoy y quieren saber, con calma y sin presión, qué necesitan para comprar.',
          topics: [
            'Cuánto necesitas de verdad para empezar',
            'Crédito, ingresos y preaprobación',
            'Programas de ayuda para el pago inicial',
            'El proceso de compra, paso a paso',
            'Costos que conviene prever',
            'Preguntas en vivo, en español o en inglés',
          ],
          note: 'En persona o en línea.',
        },
      ],
    },
    past: { title: 'Eventos pasados' },
    speaking: {
      eyebrow: 'Conferencias',
      title: 'Invita a Dolly a tu empresa u organización.',
      body: 'Dolly ha sido experta invitada en el programa "American Dream" de Louisville y da charlas sobre compra de vivienda, inversión e hipotecas, en español y en inglés.',
      topicsTitle: 'Temas',
      topics: [
        'Cómo comprar tu primera casa en Estados Unidos',
        'Bienes raíces como inversión',
        'Crédito, hipotecas y preaprobación',
        'Educación financiera para la comunidad hispana',
      ],
      audiencesTitle: 'Para',
      audiences: [
        'Empresas y sus empleados',
        'Iglesias y organizaciones comunitarias',
        'Asociaciones profesionales',
        'Medios, radio y televisión',
      ],
    },
    form: {
      eyebrow: 'Mantente al tanto',
      title: '¿Te aviso del próximo evento?',
      intro:
        'Elige qué te interesa y te escribo cuando abramos los registros. Si quieres invitar a Dolly a dar una conferencia, cuéntanos de tu organización.',
    },
  },
  en: {
    meta: {
      title: 'Real Estate Seminars and Speaking | {name}',
      description:
        'Seminars for investors and workshops for first-time buyers, in person and on Zoom. Invite {name} to speak at your company or organization.',
    },
    hero: {
      eyebrow: 'Speaking & events',
      title: 'Learn real estate live, with real questions.',
      intro:
        'From time to time I host seminars for investors and workshops for first-time buyers, with guest experts in taxes, financing and law. I also speak at companies, churches and organizations.',
      formCta: 'Tell me about the next event',
      speakingCta: 'Invite Dolly to speak',
    },
    upcoming: {
      title: 'Upcoming events',
      emptyTitle: 'We are preparing the next seminar.',
      emptyBody:
        'Leave your details and I will let you know as soon as registration opens.',
    },
    formats: {
      eyebrow: 'Formats',
      title: 'Two seminars, two moments on your path.',
      items: [
        {
          key: 'investors',
          eyebrow: 'For investors',
          title: 'Real estate investing seminar',
          summary:
            'For professionals who want to grow and protect their wealth with real estate, whether it is their first investment or their tenth.',
          topics: [
            'Stocks vs. real estate: control, return and stability',
            'Tax strategies with a CPA',
            'How to analyze a property and which numbers matter',
            'Short-term and long-term rentals',
            'Traditional, SBA and hard money financing',
            'Renovations that add value and those that do not',
            'Building your team: CPA, attorney, contractor and agent',
            'Off-market properties',
            'Live Q&A and networking',
          ],
          note: 'In person and on Zoom, with a panel of guest experts.',
        },
        {
          key: 'firstTimeBuyers',
          eyebrow: 'For first-time buyers',
          title: 'First-time homebuyer workshop',
          summary:
            'For renters who want to learn, calmly and with no pressure, what they need to buy.',
          topics: [
            'How much you really need to start',
            'Credit, income and pre-approval',
            'Down payment assistance programs',
            'The buying process, step by step',
            'Costs to plan for',
            'Live Q&A, in English or Spanish',
          ],
          note: 'In person or online.',
        },
      ],
    },
    past: { title: 'Past events' },
    speaking: {
      eyebrow: 'Speaking',
      title: 'Invite Dolly to your company or organization.',
      body: 'Dolly has been a guest expert on Louisville’s "American Dream" show and speaks about homebuying, investing and mortgages, in English and Spanish.',
      topicsTitle: 'Topics',
      topics: [
        'How to buy your first home in the United States',
        'Real estate as an investment',
        'Credit, mortgages and pre-approval',
        'Financial education for the Hispanic community',
      ],
      audiencesTitle: 'For',
      audiences: [
        'Companies and their employees',
        'Churches and community organizations',
        'Professional associations',
        'Media, radio and television',
      ],
    },
    form: {
      eyebrow: 'Stay in the loop',
      title: 'Want to hear about the next event?',
      intro:
        'Choose what interests you and I will write when registration opens. If you want to invite Dolly to speak, tell us about your organization.',
    },
  },
};
