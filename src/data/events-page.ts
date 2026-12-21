// Copy for /eventos/ and /en/events/: hero, upcoming events and the form.
// Past seminars live in src/data/seminars.ts.
import type { Lang } from '@/i18n';

export type EventsPage = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    formCta: string;
  };
  upcoming: { title: string; emptyTitle: string; emptyBody: string };
  form: { eyebrow: string; title: string; intro: string };
};

export const eventsPage: Record<Lang, EventsPage> = {
  es: {
    meta: {
      title: 'Seminarios de bienes raíces y conferencias | {name}',
      description:
        'Seminarios para inversionistas y para quienes compran su primera casa, en persona y por Zoom. Te aviso cuando abran los registros.',
    },
    hero: {
      eyebrow: 'Conferencias y eventos',
      title: 'Aprende bienes raíces en vivo, con preguntas reales.',
      intro:
        'De vez en cuando organizo seminarios para inversionistas y para quienes compran su primera casa, con expertos invitados en impuestos, financiamiento y leyes. También doy conferencias en empresas, iglesias y organizaciones.',
      formCta: 'Avísame del próximo evento',
    },
    upcoming: {
      title: 'Próximos eventos',
      emptyTitle: 'Estamos preparando el próximo seminario.',
      emptyBody: 'Déjame tus datos y te aviso en cuanto abramos los registros.',
    },
    form: {
      eyebrow: 'Mantente al tanto',
      title: '¿Te aviso del próximo evento?',
      intro: 'Elige qué te interesa y te escribo cuando abramos los registros.',
    },
  },
  en: {
    meta: {
      title: 'Real Estate Seminars and Speaking | {name}',
      description:
        'Seminars for investors and for first-time buyers, in person and on Zoom. Get notified when registration opens.',
    },
    hero: {
      eyebrow: 'Speaking & events',
      title: 'Learn real estate live, with real questions.',
      intro:
        'From time to time I host seminars for investors and for first-time buyers, with guest experts in taxes, financing and law. I also speak at companies, churches and organizations.',
      formCta: 'Tell me about the next event',
    },
    upcoming: {
      title: 'Upcoming events',
      emptyTitle: 'We are preparing the next seminar.',
      emptyBody:
        'Leave your details and I will let you know as soon as registration opens.',
    },
    form: {
      eyebrow: 'Stay in the loop',
      title: 'Want to hear about the next event?',
      intro:
        'Choose what interests you and I will write when registration opens.',
    },
  },
};
