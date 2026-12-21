// Seminars Dolly has already given, newest first. Each one has a card on
// /eventos/ and a detail page at /eventos/<slug>/. Source: the Seminars
// folder Dolly's team shared (agendas, planners, slides and photos). The
// recordings stay out of the site: they are several GB each.
// Photos live in src/assets/events/seminars/<photos>/ and are listed here in
// display order; the first one is the card and hero image.
import type { Lang } from '@/i18n';

type Text = Record<Lang, string>;

export type SeminarFormat = 'inPerson' | 'virtual' | 'hybrid';

export type SeminarPhoto = {
  file: string;
  alt: Text;
  // CSS object-position for the card and hero crops.
  position?: string;
};

export type SeminarGuest = {
  name: string;
  role: Text;
};

// Counts from the registration forms in the Seminars folder: people who
// signed up, not head counts at the door. `bought` and `refinanced` stay
// empty until Dolly confirms them; never fill them with estimates.
export type SeminarStats = {
  registered: number;
  // True when the count is a partial report taken before the event (50+).
  registeredAtLeast?: boolean;
  inPerson?: number;
  online?: number;
  firstTimeBuyers?: number;
  bought?: number;
  refinanced?: number;
};

export type Seminar = {
  slug: Text;
  // YYYY-MM-DD, or YYYY-MM when only the month is known.
  date: string;
  // 24-hour local start time (Eastern), when known.
  time?: string;
  city?: Text;
  venue?: string;
  format?: SeminarFormat;
  title: Text;
  summary: Text;
  // Four or five points for the card checklist.
  highlights: Record<Lang, string[]>;
  // Longer description for the detail page, one string per paragraph.
  intro: Record<Lang, string[]>;
  agenda: { title: Text; items: Record<Lang, string[]> }[];
  guests: SeminarGuest[];
  stats?: SeminarStats;
  photos?: { folder: string; items: SeminarPhoto[] };
};

const louisville: Text = { es: 'Louisville, KY', en: 'Louisville, KY' };
const tampa: Text = { es: 'Tampa, FL', en: 'Tampa, FL' };

const guest = (name: string, es: string, en: string): SeminarGuest => ({
  name,
  role: { es, en },
});

// Recurring guests, so a role reads the same on every page.
const jadir = guest(
  'Jadir Hernández',
  'Crédito, El Doctor del Crédito',
  'Credit, El Doctor del Crédito',
);
const juanAvila = guest(
  'Juan L. Ávila',
  'Seguro de vida, New York Life',
  'Life insurance, New York Life',
);
const leslie = guest(
  'Leslie Pérez Pérez',
  'Abogada, VPP Law Firm',
  'Attorney, VPP Law Firm',
);
const robert = guest(
  'Robert Mercado',
  'Inspector, The Boss Home Inspection',
  'Home inspector, The Boss Home Inspection',
);
const erich = guest(
  'Erich J. Redonda',
  'Préstamos, US Bank',
  'Loan officer, US Bank',
);
const pavel = guest(
  'Pavel Reyes',
  'Seguros, Pavel Reyes Insurance Agency',
  'Insurance, Pavel Reyes Insurance Agency',
);
const nadia = guest('Nadia Calaña', 'Impuestos', 'Taxes');
const toste = guest(
  'Joel y Zuli Toste',
  'Realtors, Elite KY Homes',
  'Realtors, Elite KY Homes',
);
const jorge = guest(
  'Jorge Montero',
  'Realtor, Elite KY Homes',
  'Realtor, Elite KY Homes',
);
const romi = guest(
  'Romi Torres',
  'Realtor, Elite KY Homes',
  'Realtor, Elite KY Homes',
);
const mario = guest(
  'Mario Pentón',
  'Periodista, invitado especial',
  'Journalist, special guest',
);

// The buying process as Dolly teaches it in every first-time buyer seminar.
const closingAgenda = {
  title: { es: 'El cierre', en: 'Closing day' },
  items: {
    es: [
      'Cuándo se agenda el cierre: el clear to close',
      'El recorrido final antes de firmar',
      'Activar agua, luz e internet a tu nombre',
      'Qué firmas en la mesa de cierre y quién va',
      'Después del cierre: revisar tu póliza y cambiar las cerraduras',
    ],
    en: [
      'When closing is scheduled: the clear to close',
      'The final walk-through before signing',
      'Putting water, power and internet in your name',
      'What you sign at the closing table and who attends',
      'After closing: review your policy and change the locks',
    ],
  },
};

export const seminars: Seminar[] = [
  {
    slug: {
      es: 'seminario-primer-comprador-en-linea-2026',
      en: 'first-time-homebuyer-seminar-online-2026',
    },
    date: '2026-09-05',
    stats: { registered: 73, inPerson: 3, online: 70 },
    time: '11:00',
    city: { es: 'En línea', en: 'Online' },
    format: 'virtual',
    title: {
      es: 'Seminario para compradores, en vivo por Zoom',
      en: 'Homebuyer seminar, live on Zoom',
    },
    summary: {
      es: 'Una mañana entera por Zoom para entender la compra de principio a fin, desde cualquier estado. Para educar, no para vender.',
      en: 'A full morning on Zoom to understand buying from start to finish, from any state. To teach, not to sell.',
    },
    highlights: {
      es: [
        'Cómo prepararte financieramente',
        'La preaprobación, por teléfono y en línea',
        'FHA, convencional, USDA, VA y Non-QM',
        'Qué no hacer mientras compras',
        'Comprar ahora o esperar',
      ],
      en: [
        'How to get ready financially',
        'Pre-approval, by phone and online',
        'FHA, conventional, USDA, VA and Non-QM',
        'What not to do while you buy',
        'Buying now or waiting',
      ],
    },
    intro: {
      es: [
        'Fue nuestro primer seminario 100 % en línea: un sábado por la mañana, en vivo por Zoom, para que nadie se lo perdiera por vivir lejos de Tampa o de Louisville.',
        'Recorrimos la compra completa, paso a paso, y dedicamos un buen rato a la preaprobación: qué documentos pide el banco y cómo llenar la solicitud en línea sin errores.',
      ],
      en: [
        'It was our first fully online seminar: a Saturday morning, live on Zoom, so nobody missed it for living far from Tampa or Louisville.',
        'We went through the whole purchase, step by step, and spent a good while on pre-approval: which documents the bank asks for and how to fill out the online application without mistakes.',
      ],
    },
    agenda: [
      {
        title: { es: 'Antes de empezar', en: 'Before you start' },
        items: {
          es: [
            'Por qué elegir un agente y cómo elegir el correcto',
            'La línea de tiempo de la compra',
            'Lo que ofrecemos en Florida y Kentucky',
          ],
          en: [
            'Why work with an agent and how to choose the right one',
            'The home buying timeline',
            'What we offer in Florida and Kentucky',
          ],
        },
      },
      {
        title: { es: 'Preaprobación y crédito', en: 'Pre-approval and credit' },
        items: {
          es: [
            'Cuánto tarda la preaprobación y qué considerar',
            'Documentos para empleados W-2 y verificaciones adicionales',
            'La solicitud en línea, pantalla por pantalla',
            'Cómo mejorar tu crédito y subirlo más rápido',
          ],
          en: [
            'How long pre-approval takes and what to consider',
            'Documents for W-2 employees and extra verifications',
            'The online application, screen by screen',
            'How to improve your credit and raise it faster',
          ],
        },
      },
      {
        title: { es: 'Contrato y préstamo', en: 'Contract and loan' },
        items: {
          es: [
            'Qué es un contrato y sus fases',
            'Gastos iniciales y cómo cobran realtors y prestamistas',
            'FHA, convencional, USDA, VA, Non-QM y préstamos de cartera',
            'Lo que no debes hacer durante el proceso',
            'Broker o banco directo: qué conviene',
          ],
          en: [
            'What a contract is and its phases',
            'Upfront costs and how realtors and lenders are paid',
            'FHA, conventional, USDA, VA, Non-QM and portfolio loans',
            'What not to do during the process',
            'Broker or bank: which is better',
          ],
        },
      },
      {
        title: { es: 'Estrategia', en: 'Strategy' },
        items: {
          es: [
            'Cómo competir en un mercado con poco inventario',
            'Por qué comprar ahora o esperar',
            'Puntos de descuento: cuándo convienen',
            'El pago real en Florida y en Kentucky',
          ],
          en: [
            'How to compete in a low-inventory market',
            'Why buy now or wait',
            'Discount points: when they pay off',
            'The real payment in Florida and in Kentucky',
          ],
        },
      },
    ],
    guests: [
      guest('Nadia Calaña', 'Crédito', 'Credit'),
      guest(
        'Jorge Montero',
        'Inspecciones, Elite KY Homes',
        'Inspections, Elite KY Homes',
      ),
    ],
  },
  {
    slug: {
      es: 'seminario-primer-comprador-louisville-2026',
      en: 'first-time-homebuyer-seminar-louisville-2026',
    },
    date: '2026-03-28',
    stats: { registered: 253, inPerson: 26, online: 227 },
    time: '11:00',
    city: louisville,
    format: 'hybrid',
    title: {
      es: 'Seminario de primer comprador: construye tu conocimiento',
      en: 'First-time buyer seminar: build your knowledge',
    },
    summary: {
      es: 'El seminario más completo hasta hoy: quince expertos, de la preaprobación al seguro de título, con estrategia para comprar en el mercado actual.',
      en: 'Our most complete seminar so far: fifteen experts, from pre-approval to title insurance, with a strategy for today’s market.',
    },
    highlights: {
      es: [
        'Estrategia para comprar con ventaja',
        'Preaprobación y crédito, en dos partes',
        'Qué defectos de una inspección son normales',
        'FHA y convencional: el pago real en KY y FL',
        'Seguro de título y deducciones fiscales',
      ],
      en: [
        'A strategy to buy with an edge',
        'Pre-approval and credit, in two parts',
        'Which inspection defects are normal',
        'FHA and conventional: the real payment in KY and FL',
        'Title insurance and tax deductions',
      ],
    },
    intro: {
      es: [
        'Volvimos a Louisville con el equipo más grande que hemos reunido: realtors, prestamistas, inspectores, agentes de seguros, abogados y expertos en impuestos, cada uno con su tema.',
        'El mensaje del día: si vas a comprar casa en 2026, necesitas estrategia, no emoción. Por eso comparamos números reales, con el mismo préstamo en Kentucky y en Florida, para que veas cómo cambia el pago según el estado.',
      ],
      en: [
        'We went back to Louisville with the biggest team we have ever brought together: realtors, lenders, inspectors, insurance agents, attorneys and tax experts, each with their own topic.',
        'The message of the day: if you are buying a home in 2026, you need a strategy, not emotion. So we compared real numbers, with the same loan in Kentucky and in Florida, to show how the payment changes by state.',
      ],
    },
    agenda: [
      {
        title: { es: 'Preparación', en: 'Getting ready' },
        items: {
          es: [
            'La cronología de la compra',
            'Preaprobación, en dos partes',
            'Cómo mejorar tu crédito antes de aplicar',
          ],
          en: [
            'The home buying timeline',
            'Pre-approval, in two parts',
            'How to improve your credit before you apply',
          ],
        },
      },
      {
        title: {
          es: 'Oferta, contrato e inspección',
          en: 'Offer, contract and inspection',
        },
        items: {
          es: [
            'Las fases del contrato',
            'Por qué contratar a un inspector y cómo saber si es bueno',
            'Qué defectos son normales y cuáles son una alerta',
            'Qué mirar al elegir el seguro de la casa',
          ],
          en: [
            'The phases of the contract',
            'Why hire an inspector and how to know they are good',
            'Which defects are normal and which are a red flag',
            'What to look for in a homeowners policy',
          ],
        },
      },
      {
        title: { es: 'Financiamiento', en: 'Financing' },
        items: {
          es: [
            'Tipos de préstamo y opciones de financiamiento',
            'Lo que sí y lo que no debes hacer',
            'Programas de primer comprador, incluido Dreambuilder',
            'Puntos de descuento y punto de equilibrio',
            'FHA 3.5 % y convencional 3 % y 5 %: Kentucky vs. Florida',
          ],
          en: [
            'Loan types and financing options',
            'The do’s and don’ts',
            'First-time buyer programs, including Dreambuilder',
            'Discount points and the break-even point',
            'FHA 3.5% and conventional 3% and 5%: Kentucky vs. Florida',
          ],
        },
      },
      {
        title: { es: 'Impuestos y cierre', en: 'Taxes and closing' },
        items: {
          es: [
            'Deducciones fiscales para propietarios',
            'El proceso y los gastos de cierre',
            'Qué es un seguro de título (del dueño y del prestamista)',
            'Qué es un title commitment',
          ],
          en: [
            'Tax deductions for homeowners',
            'The closing process and closing costs',
            'What title insurance is (owner’s and lender’s)',
            'What a title commitment is',
          ],
        },
      },
    ],
    guests: [
      toste,
      guest('Elizabeth Pérez', 'Realtor', 'Realtor'),
      guest('Yaimy Real', 'Realtor', 'Realtor'),
      guest('Daniel Romero', 'Crédito', 'Credit'),
      robert,
      guest('Alejandro S. Norbert', 'Inspector', 'Home inspector'),
      guest(
        'Daniel Cáceres Reyna',
        'Seguro de propiedad',
        'Property insurance',
      ),
      guest('Nadia Calaña', 'Tipos de préstamo', 'Loan types'),
      guest('Arlette Claudia Syms', 'Realtor', 'Realtor'),
      erich,
      guest(
        'Daniel Guzmán',
        'Préstamos, First Financial Bank',
        'Loan officer, First Financial Bank',
      ),
      guest(
        'Dany Medina y Ricardo Fernández',
        'Impuestos, Bluegrass Multiservices',
        'Taxes, Bluegrass Multiservices',
      ),
      jorge,
      guest('Ivannia Santana', 'Seguro de título', 'Title insurance'),
      guest(
        'Anika G. Milián',
        'Abogada, B&M Law Firm',
        'Attorney, B&M Law Firm',
      ),
    ],
    photos: {
      folder: 'louisville-2026',
      items: [
        {
          file: '01-seminar-room-louisville-2026',
          alt: {
            es: 'Asistentes del seminario de primer comprador en Louisville, 2026',
            en: 'Attendees at the 2026 first-time buyer seminar in Louisville',
          },
        },
        {
          file: '02-dolly-torres-presenting-2026',
          alt: {
            es: 'Dolly Torres presenta frente a la pantalla del seminario',
            en: 'Dolly Torres presenting in front of the seminar screen',
          },
        },
        {
          file: '03-realtors-presenting-timeline',
          alt: {
            es: 'Dos realtors explican la cronología de la compra',
            en: 'Two realtors explain the home buying timeline',
          },
        },
        {
          file: '04-loan-officer-first-time-buyer-program',
          alt: {
            es: 'Un prestamista presenta el programa de primer comprador',
            en: 'A loan officer presents the first-time buyer program',
          },
        },
        {
          file: '05-title-company-closing-process',
          alt: {
            es: 'La compañía de título explica el proceso de cierre',
            en: 'The title company explains the closing process',
          },
        },
        {
          file: '06-karlito-madrid-video-message',
          alt: {
            es: 'Mensaje en video de Karlito Madrid durante el seminario',
            en: 'Video message from Karlito Madrid during the seminar',
          },
        },
        {
          file: '07-panel-of-experts-qa',
          alt: {
            es: 'Panel de expertos responde las preguntas del público',
            en: 'The panel of experts answers questions from the audience',
          },
        },
        {
          file: '08-speakers-with-dolly-torres',
          alt: {
            es: 'Dolly Torres con dos de los expertos invitados',
            en: 'Dolly Torres with two of the guest experts',
          },
        },
      ],
    },
  },
  {
    slug: {
      es: 'seminario-primer-comprador-louisville-2025',
      en: 'first-time-homebuyer-seminar-louisville-2025',
    },
    date: '2025-04-05',
    stats: { registered: 430, inPerson: 73, online: 357 },
    time: '11:00',
    city: louisville,
    venue: 'Bluegrass Land Title',
    format: 'hybrid',
    title: {
      es: 'Seminario de compradores en Louisville',
      en: 'Homebuyer seminar in Louisville',
    },
    summary: {
      es: 'Sala llena en Louisville y transmisión por Zoom: de la preaprobación al cierre, con inspector, prestamista, abogada y agente de seguros.',
      en: 'A full room in Louisville and a Zoom stream: from pre-approval to closing, with an inspector, a lender, an attorney and an insurance agent.',
    },
    highlights: {
      es: [
        'Cómo elegir a tu realtor y armar tu equipo',
        'Preaprobación: tiempos y documentos',
        'Inspecciones: tipos, duración y precios',
        'Préstamos, puntos y programas de ayuda',
        'Gastos de cierre y seguro de título',
      ],
      en: [
        'How to choose your realtor and build your team',
        'Pre-approval: timing and documents',
        'Inspections: types, length and prices',
        'Loans, points and assistance programs',
        'Closing costs and title insurance',
      ],
    },
    intro: {
      es: [
        'Un sábado en las oficinas de Bluegrass Land Title, con sala llena y la transmisión en vivo por Zoom para quienes estaban fuera de Kentucky.',
        'Cada experto explicó su parte del proceso y, al final, todos respondimos preguntas en panel y atendimos consultas privadas.',
      ],
      en: [
        'A Saturday at the Bluegrass Land Title offices, with a full room and a live Zoom stream for those outside Kentucky.',
        'Each expert explained their part of the process and, at the end, we all answered questions as a panel and held private consultations.',
      ],
    },
    agenda: [
      {
        title: { es: 'Antes de empezar', en: 'Before you start' },
        items: {
          es: [
            'Por qué elegir un agente inmobiliario',
            'Cómo formar tu equipo de representación',
            'Alinear tus expectativas con el precio, la condición y la ubicación',
          ],
          en: [
            'Why work with a real estate agent',
            'How to build your representation team',
            'Matching your expectations to price, condition and location',
          ],
        },
      },
      {
        title: { es: 'Preaprobación y crédito', en: 'Pre-approval and credit' },
        items: {
          es: [
            'Cuánto tarda y cuánto dura la carta de preaprobación',
            'Identificación, ingresos, empleo y estados de cuenta',
            'Cómo mejorar tu crédito para comprar',
          ],
          en: [
            'How long it takes and how long the letter lasts',
            'ID, income, employment and bank statements',
            'How to improve your credit to buy',
          ],
        },
      },
      {
        title: { es: 'Contrato e inspección', en: 'Contract and inspection' },
        items: {
          es: [
            'Contrato estándar, construcción nueva y AS IS',
            'Seller’s disclosure, addendums y garantía',
            'Inspección general, de termitas, moho y radón',
            'Qué hacer con el reporte para negociar',
          ],
          en: [
            'Standard, new construction and AS IS contracts',
            'Seller’s disclosure, addendums and warranty',
            'General, termite, mold and radon inspections',
            'Using the report to negotiate',
          ],
        },
      },
      {
        title: { es: 'Préstamo y cierre', en: 'Loan and closing' },
        items: {
          es: [
            'Gastos iniciales, pago inicial y gastos de cierre',
            'Conventional, FHA, USDA, VA y Non-QM',
            'Seguros de la casa y protección hipotecaria',
            'Seguro de título y quién va al cierre',
            'Deducciones fiscales para propietarios',
          ],
          en: [
            'Upfront costs, down payment and closing costs',
            'Conventional, FHA, USDA, VA and Non-QM',
            'Homeowners insurance and mortgage protection',
            'Title insurance and who attends closing',
            'Tax deductions for homeowners',
          ],
        },
      },
    ],
    guests: [
      romi,
      mario,
      toste,
      jorge,
      guest(
        'Zulia Regueiferos',
        'Realtor, Elite KY Homes',
        'Realtor, Elite KY Homes',
      ),
      robert,
      pavel,
      nadia,
      erich,
    ],
    photos: {
      folder: 'louisville-2025',
      items: [
        {
          file: '01-full-room-louisville-seminar',
          alt: {
            es: 'Sala llena en el seminario de compradores de Louisville, 2025',
            en: 'A full room at the 2025 homebuyer seminar in Louisville',
          },
        },
        {
          file: '02-dolly-torres-opening-the-seminar',
          alt: {
            es: 'Dolly Torres abre el seminario de primeros compradores',
            en: 'Dolly Torres opens the first-time buyer seminar',
          },
        },
        {
          file: '03-dolly-torres-home-buying-timeline',
          alt: {
            es: 'Dolly Torres explica la cronología de la compra',
            en: 'Dolly Torres explains the home buying timeline',
          },
        },
        {
          file: '04-loan-process-with-lender',
          alt: {
            es: 'Dolly Torres y un prestamista explican el proceso de préstamo',
            en: 'Dolly Torres and a lender explain the loan process',
          },
        },
        {
          file: '05-mario-penton-special-guest',
          alt: {
            es: 'Dolly Torres presenta al periodista Mario Pentón, invitado especial',
            en: 'Dolly Torres introduces journalist Mario Pentón, special guest',
          },
        },
        {
          file: '06-home-inspector-presenting',
          alt: {
            es: 'El inspector Robert Mercado habla de las inspecciones',
            en: 'Inspector Robert Mercado talks about inspections',
          },
        },
        {
          file: '07-insurance-agent-presenting',
          alt: {
            es: 'Un agente de seguros responde preguntas del público',
            en: 'An insurance agent answers questions from the audience',
          },
        },
        {
          file: '08-attendees-listening',
          alt: {
            es: 'Asistentes atentos durante el seminario',
            en: 'Attendees listening during the seminar',
          },
        },
        {
          file: '09-team-and-sponsors-group-photo',
          alt: {
            es: 'Dolly Torres con el equipo y los expertos invitados',
            en: 'Dolly Torres with the team and the guest experts',
          },
        },
      ],
    },
  },
  {
    slug: {
      es: 'seminario-primer-comprador-tampa-2024',
      en: 'first-time-homebuyer-seminar-tampa-2024',
    },
    date: '2024-11-02',
    stats: { registered: 295, inPerson: 14, online: 281 },
    time: '09:00',
    city: tampa,
    format: 'hybrid',
    title: {
      es: 'Seminario de compradores en Tampa',
      en: 'Homebuyer seminar in Tampa',
    },
    summary: {
      es: 'Un grupo pequeño en Tampa, y otros conectados por Zoom, para ver la compra en detalle: preaprobación, inspección, préstamos, cierre e impuestos.',
      en: 'A small group in Tampa, with others on Zoom, to go through buying in detail: pre-approval, inspection, loans, closing and taxes.',
    },
    highlights: {
      es: [
        'Preaprobación y documentos a reunir',
        'Cómo mejorar tu crédito',
        'Inspecciones: qué esperar y cuánto cuestan',
        'Préstamos, puntos y Hometown Heroes',
        'Impuestos para propietarios',
      ],
      en: [
        'Pre-approval and the documents to gather',
        'How to improve your credit',
        'Inspections: what to expect and what they cost',
        'Loans, points and Hometown Heroes',
        'Taxes for homeowners',
      ],
    },
    intro: {
      es: [
        'Una mesa de trabajo en Tampa, con desayuno, libretas y preguntas desde el principio, y la transmisión por Zoom para quienes nos seguían desde otros estados.',
        'Fue un seminario de detalle: los documentos de la preaprobación uno por uno, los precios promedio de las inspecciones y lo que de verdad cuesta cerrar en Florida y en Kentucky.',
      ],
      en: [
        'A working table in Tampa, with breakfast, notebooks and questions from the start, and a Zoom stream for those following from other states.',
        'It was a seminar of details: the pre-approval documents one by one, average inspection prices and what closing really costs in Florida and in Kentucky.',
      ],
    },
    agenda: [
      {
        title: { es: 'Antes de empezar', en: 'Before you start' },
        items: {
          es: [
            'Por qué y cómo elegir a tu realtor',
            'La línea de tiempo: búsqueda y bajo contrato',
            'No estás obligado a usar las compañías que te refiero',
          ],
          en: [
            'Why and how to choose your realtor',
            'The timeline: the search and under contract',
            'You are not required to use the companies I refer',
          ],
        },
      },
      {
        title: { es: 'Preaprobación y crédito', en: 'Pre-approval and credit' },
        items: {
          es: [
            'La carta vale 90 días si nada cambia en tus finanzas',
            'Identificación, ingresos, empleo, cuentas y pago inicial',
            'Cómo subir tu crédito rápido para comprar',
          ],
          en: [
            'The letter lasts 90 days if nothing changes in your finances',
            'ID, income, employment, accounts and down payment',
            'How to raise your credit fast to buy',
          ],
        },
      },
      {
        title: { es: 'Contrato e inspección', en: 'Contract and inspection' },
        items: {
          es: [
            'Tipos de contrato, addendums y garantía',
            'Inspección general y especializadas',
            'Duración, reporte y negociación',
          ],
          en: [
            'Contract types, addendums and warranty',
            'General and specialized inspections',
            'Length, report and negotiation',
          ],
        },
      },
      {
        title: {
          es: 'Préstamo, cierre e impuestos',
          en: 'Loan, closing and taxes',
        },
        items: {
          es: [
            'Gastos de cierre: Florida 4–5 %, Kentucky 2–4 %',
            'Conventional, FHA, USDA, VA y Non-QM',
            'Qué son los puntos y Hometown Heroes en Florida',
            'Seguro de título y protección hipotecaria',
            'Deducciones para propietarios y para trabajadores 1099',
          ],
          en: [
            'Closing costs: Florida 4–5%, Kentucky 2–4%',
            'Conventional, FHA, USDA, VA and Non-QM',
            'What points are and Hometown Heroes in Florida',
            'Title insurance and mortgage protection',
            'Deductions for homeowners and 1099 workers',
          ],
        },
      },
    ],
    guests: [
      leslie,
      jadir,
      juanAvila,
      guest('Luis E. Vásquez', 'Inspector', 'Home inspector'),
      nadia,
    ],
    photos: {
      folder: 'tampa-2024',
      items: [
        {
          file: '01-attendees-around-the-table-tampa',
          alt: {
            es: 'Asistentes alrededor de la mesa en el seminario de Tampa, 2024',
            en: 'Attendees around the table at the 2024 Tampa seminar',
          },
        },
        {
          file: '02-home-inspector-presenting-tampa',
          alt: {
            es: 'El inspector explica los tipos de inspección',
            en: 'The inspector explains the types of inspection',
          },
          position: '50% 30%',
        },
        {
          file: '03-attendees-taking-notes-tampa',
          alt: {
            es: 'Asistentes toman notas durante el seminario',
            en: 'Attendees take notes during the seminar',
          },
        },
        {
          file: '04-attendees-listening-tampa',
          alt: {
            es: 'Asistentes escuchan a los expertos',
            en: 'Attendees listen to the experts',
          },
        },
        {
          file: '05-financial-advisor-qa-tampa',
          alt: {
            es: 'Sesión de preguntas sobre protección hipotecaria',
            en: 'Q&A on mortgage protection',
          },
        },
        {
          file: '06-seminar-room-tampa',
          alt: {
            es: 'La sala del seminario en Tampa',
            en: 'The seminar room in Tampa',
          },
        },
      ],
    },
  },
  {
    slug: {
      es: 'seminario-primer-comprador-louisville-2024',
      en: 'first-time-homebuyer-seminar-louisville-2024',
    },
    date: '2024-04-27',
    stats: { registered: 165, inPerson: 24, online: 141 },
    time: '10:00',
    city: louisville,
    format: 'hybrid',
    title: {
      es: 'Seminario de primer comprador en Louisville',
      en: 'First-time buyer seminar in Louisville',
    },
    summary: {
      es: 'El primer seminario en Kentucky con expertos de los dos estados, para entender la compra en Kentucky y en Florida.',
      en: 'Our first seminar in Kentucky with experts from both states, to understand buying in Kentucky and in Florida.',
    },
    highlights: {
      es: [
        'Cómo buscar casa y hacer una oferta competitiva',
        'Conventional, FHA, USDA, VA y Non-QM',
        'Programa de ayuda para el pago inicial',
        'Seguro de la casa y endosos',
        'El cierre en Kentucky y en Florida',
      ],
      en: [
        'How to search and make a competitive offer',
        'Conventional, FHA, USDA, VA and Non-QM',
        'A down payment assistance program',
        'Homeowners insurance and endorsements',
        'Closing in Kentucky and in Florida',
      ],
    },
    intro: {
      es: [
        'Organizamos el seminario en seis bloques, de la bienvenida al cierre, con una compañía de cierre de Kentucky y una abogada de Florida para comparar cómo se cierra en cada estado.',
        'Nos acompañó el periodista Mario Pentón como invitado especial, y quienes no pudieron venir siguieron el seminario por Zoom.',
      ],
      en: [
        'We organized the seminar in six blocks, from the welcome to closing, with a Kentucky closing company and a Florida attorney to compare how each state closes.',
        'Journalist Mario Pentón joined us as a special guest, and those who could not come followed the seminar on Zoom.',
      ],
    },
    agenda: [
      {
        title: { es: 'Empezar el proceso', en: 'Starting the process' },
        items: {
          es: [
            'Definir lo que necesitas y lo que deseas en una casa',
            'Reunión con el prestamista y tipos de préstamo',
            'Cómo hacer una oferta y negociar contraofertas',
          ],
          en: [
            'Defining what you need and want in a home',
            'Meeting the lender and loan types',
            'How to make an offer and negotiate counteroffers',
          ],
        },
      },
      {
        title: { es: 'Bajo contrato', en: 'Under contract' },
        items: {
          es: [
            'Qué es un contrato, el seller’s disclosure y los addendums',
            'Por qué contratar un inspector y qué esperar',
          ],
          en: [
            'What a contract is, the seller’s disclosure and addendums',
            'Why hire an inspector and what to expect',
          ],
        },
      },
      {
        title: { es: 'Finanzas', en: 'Finances' },
        items: {
          es: [
            'Gastos iniciales, pago inicial y gastos de cierre',
            'Programa de primer comprador y ayuda para el pago inicial',
            'Cómo mejorar tu crédito rápido',
            'Seguro de la casa: qué mirar y qué endosos pedir',
          ],
          en: [
            'Upfront costs, down payment and closing costs',
            'First-time buyer program and down payment assistance',
            'How to improve your credit fast',
            'Homeowners insurance: what to look for and which endorsements',
          ],
        },
      },
      {
        title: { es: 'El cierre', en: 'Closing' },
        items: {
          es: [
            'Seguro de título del dueño y del prestamista',
            'Gastos de cierre: entre 2 % y 6 % del precio',
            'Cierres a distancia y con poder notarial',
            'Cómo proteger tu hipoteca después del cierre',
          ],
          en: [
            'Owner’s and lender’s title insurance',
            'Closing costs: between 2% and 6% of the price',
            'Remote closings and closings by power of attorney',
            'How to protect your mortgage after closing',
          ],
        },
      },
    ],
    guests: [
      toste,
      robert,
      erich,
      jadir,
      pavel,
      leslie,
      guest(
        'Cynthia Romero',
        'Compañía de cierre, Bluegrass Land Title',
        'Closing company, Bluegrass Land Title',
      ),
      juanAvila,
      mario,
    ],
  },
  {
    slug: {
      es: 'seminario-primer-comprador-miami-2023',
      en: 'first-time-homebuyer-seminar-miami-2023',
    },
    date: '2023-09-30',
    stats: { registered: 50, registeredAtLeast: true, firstTimeBuyers: 46 },
    time: '10:00',
    city: { es: 'Miami, FL', en: 'Miami, FL' },
    format: 'inPerson',
    title: {
      es: 'Seminario de primer comprador en Miami',
      en: 'First-time buyer seminar in Miami',
    },
    summary: {
      es: 'Los 12 pasos de la compra de una casa, explicados en Miami por el equipo de Elite KY Homes y sus invitados.',
      en: 'The 12 steps of buying a home, explained in Miami by the Elite KY Homes team and its guests.',
    },
    highlights: {
      es: [
        'Los 12 pasos de la compra',
        'Precalificación y revisión de crédito',
        'Depósito inicial y términos del contrato',
        'Inspección, tasación y seguro',
        'Clear to close y costos de cierre',
      ],
      en: [
        'The 12 steps of buying a home',
        'Pre-qualification and a credit review',
        'Earnest money and contract terms',
        'Inspection, appraisal and insurance',
        'Clear to close and closing costs',
      ],
    },
    intro: {
      es: [
        'Con la realtor Jennifer Fernández como anfitriona, recorrimos en Miami los 12 pasos de la compra de una casa, del primer contacto con tu realtor hasta el día del cierre.',
        'En cada paso habló el experto que lo vive a diario: el prestamista, el especialista en crédito, las abogadas que cierran y el asesor de seguros.',
      ],
      en: [
        'With realtor Jennifer Fernández as host, we walked through the 12 steps of buying a home in Miami, from your first call with a realtor to closing day.',
        'At each step, the expert who handles it every day spoke: the lender, the credit specialist, the closing attorneys and the insurance advisor.',
      ],
    },
    agenda: [
      {
        title: { es: 'Pasos 1 a 3', en: 'Steps 1 to 3' },
        items: {
          es: [
            'Escoger un realtor que te guíe',
            'Obtener tu precalificación',
            'Revisar tu crédito',
          ],
          en: [
            'Choosing a realtor to guide you',
            'Getting pre-qualified',
            'Reviewing your credit',
          ],
        },
      },
      {
        title: { es: 'Pasos 4 a 6', en: 'Steps 4 to 6' },
        items: {
          es: [
            'Buscar casa: tipo de propiedad, área, HOA y presupuesto',
            'Hacer ofertas hasta que te acepten una',
            'El depósito inicial y los términos legales del contrato',
          ],
          en: [
            'House hunting: property type, area, HOA and budget',
            'Making offers until one is accepted',
            'Earnest money and the legal terms of the contract',
          ],
        },
      },
      {
        title: { es: 'Pasos 7 a 12', en: 'Steps 7 to 12' },
        items: {
          es: [
            'Inspecciones y tasación',
            'Seguro de la casa y protección para tu familia',
            'Financiamiento y clear to close',
            'Costos de cierre y el día del cierre',
          ],
          en: [
            'Inspections and appraisal',
            'Homeowners insurance and protection for your family',
            'Financing and clear to close',
            'Closing costs and closing day',
          ],
        },
      },
    ],
    guests: [
      guest('Jennifer Fernández', 'Realtor, anfitriona', 'Realtor, host'),
      guest('Liliana Ramos', 'Realtor, coanfitriona', 'Realtor, co-host'),
      guest('Esteban Pérez', 'Préstamos, PRMG', 'Loan officer, PRMG'),
      jadir,
      guest(
        'Valerie Hassan',
        'Abogada, VPP Law Firm',
        'Attorney, VPP Law Firm',
      ),
      leslie,
      juanAvila,
      romi,
    ],
    photos: {
      folder: 'miami-2023',
      items: [
        {
          file: '01-dolly-torres-with-speakers-miami-seminar',
          alt: {
            es: 'Dolly Torres con expertos del seminario de Miami, 2023',
            en: 'Dolly Torres with speakers at the 2023 Miami seminar',
          },
          position: '50% 30%',
        },
        {
          file: '02-team-and-guests-miami-seminar',
          alt: {
            es: 'Equipo e invitados del seminario de Miami',
            en: 'Team and guests at the Miami seminar',
          },
          position: '50% 30%',
        },
        {
          file: '03-elite-ky-homes-team-miami-office',
          alt: {
            es: 'El equipo de Elite KY Homes en la oficina de Miami',
            en: 'The Elite KY Homes team at the Miami office',
          },
        },
        {
          file: '04-speakers-selfie-miami-seminar',
          alt: {
            es: 'Selfie de los expertos al terminar el seminario',
            en: 'A selfie of the speakers after the seminar',
          },
        },
      ],
    },
  },
  {
    slug: {
      es: 'seminario-primer-comprador-tampa-2023',
      en: 'first-time-homebuyer-seminar-tampa-2023',
    },
    date: '2023-07-08',
    stats: { registered: 142, firstTimeBuyers: 133, inPerson: 17, online: 125 },
    time: '10:00',
    city: tampa,
    format: 'hybrid',
    title: {
      es: 'Seminario de primer comprador en Tampa',
      en: 'First-time buyer seminar in Tampa',
    },
    summary: {
      es: 'Un estudio a fondo de lo que implica comprar casa en Estados Unidos, con un equipo de préstamos y un asesor de seguros.',
      en: 'An in-depth look at what buying a home in the United States involves, with a lending team and an insurance advisor.',
    },
    highlights: {
      es: [
        'Cómo buscar casa y evaluar su potencial',
        'Tipos de préstamo y estimado de cierre',
        'Gastos iniciales y pago inicial (3 %–25 %)',
        'Qué documentos pide el banco',
        'Protección hipotecaria después del cierre',
      ],
      en: [
        'How to search and judge a home’s potential',
        'Loan types and the closing estimate',
        'Upfront costs and down payment (3%–25%)',
        'Which documents the bank asks for',
        'Mortgage protection after closing',
      ],
    },
    intro: {
      es: [
        'El propósito fue dar información correcta y completa para que cada asistente entendiera qué esperar en cada etapa de la compra.',
        'Fue presencial en Tampa, con la opción de seguirlo por Zoom, y terminamos con preguntas abiertas: si es buen momento para comprar o si necesitas dos años de empleo y de impuestos.',
      ],
      en: [
        'The goal was to give accurate, complete information so every attendee understood what to expect at each stage of buying.',
        'It was in person in Tampa, with the option to follow on Zoom, and we closed with open questions: whether it is a good time to buy, or whether you need two years of work and tax returns.',
      ],
    },
    agenda: [
      {
        title: { es: 'Empezar el proceso', en: 'Starting the process' },
        items: {
          es: [
            'Por qué y cómo elegir a tu realtor',
            'Definir lo que necesitas y buscar en línea',
            'Hacer una oferta competitiva y negociar',
            'De 30 a 45 días para cerrar',
          ],
          en: [
            'Why and how to choose your realtor',
            'Defining what you need and searching online',
            'Making a competitive offer and negotiating',
            '30 to 45 days to close',
          ],
        },
      },
      {
        title: { es: 'Durante el proceso', en: 'During the process' },
        items: {
          es: [
            'Contratos estándar, de construcción nueva y AS IS',
            'Inspecciones, garantía y cotizaciones de seguro',
            'Depósito, tasación y survey en Florida',
            'Gastos de cierre: entre 3 % y 4 % del precio',
            'Tasa fija o variable, y préstamos de 5 a 40 años',
          ],
          en: [
            'Standard, new construction and AS IS contracts',
            'Inspections, warranty and insurance quotes',
            'Deposit, appraisal and the Florida survey',
            'Closing costs: between 3% and 4% of the price',
            'Fixed or adjustable rates, and 5- to 40-year loans',
          ],
        },
      },
      {
        title: { es: 'El préstamo', en: 'The loan' },
        items: {
          es: [
            'Cómo prepararte: crédito y relación deuda-ingreso',
            'Dueños de negocio, 1099 y declaraciones de impuestos',
            'Broker o banco: diferencias',
          ],
          en: [
            'How to prepare: credit and debt-to-income',
            'Business owners, 1099s and tax returns',
            'Broker or bank: the differences',
          ],
        },
      },
      closingAgenda,
    ],
    guests: [
      guest(
        'Orlando J. Mantilla y Orlando A. Mantilla',
        'Préstamos, Innovative Mortgage Solutions',
        'Lending, Innovative Mortgage Solutions',
      ),
      juanAvila,
      guest('Jennifer Fernández', 'Realtor', 'Realtor'),
      romi,
    ],
  },
  {
    slug: {
      es: 'seminario-primer-comprador-2018',
      en: 'first-time-homebuyer-seminar-2018',
    },
    date: '2018-10',
    title: {
      es: 'Nuestro primer seminario para compradores',
      en: 'Our first homebuyer seminar',
    },
    summary: {
      es: 'Donde empezó todo: el mismo año en que abrió Elite KY Homes, un seminario para entender la compra y saber qué esperar.',
      en: 'Where it all began: the same year Elite KY Homes opened, a seminar to understand buying and know what to expect.',
    },
    highlights: {
      es: [
        'Por qué y cómo elegir a tu realtor',
        'La línea de tiempo de la compra',
        'Qué hacer y qué no hacer bajo contrato',
        'Inspección y garantía',
        'Qué esperar el día del cierre',
      ],
      en: [
        'Why and how to choose your realtor',
        'The home buying timeline',
        'Do’s and don’ts under contract',
        'Inspection and warranty',
        'What to expect on closing day',
      ],
    },
    intro: {
      es: [
        'Elite KY Homes abrió sus puertas en abril de 2018 con un propósito: educar. No solo vendemos casas, también cuidamos la experiencia de cada cliente en el proceso.',
        'Ese octubre di el primer seminario para compradores, con un objetivo que sigue igual: dar información correcta para que entiendas el proceso y sepas qué esperar.',
      ],
      en: [
        'Elite KY Homes opened its doors in April 2018 with one purpose: to educate. We do not just sell homes; we care for each client’s experience along the way.',
        'That October I gave the first homebuyer seminar, with a goal that has not changed: accurate information so you understand the process and know what to expect.',
      ],
    },
    agenda: [
      {
        title: { es: 'Empezar el proceso', en: 'Starting the process' },
        items: {
          es: [
            'Por qué elegir un realtor',
            'Cómo elegir el realtor adecuado para ti',
            'La línea de tiempo de la compra',
          ],
          en: [
            'Why work with a realtor',
            'How to choose the right realtor for you',
            'The home buying timeline',
          ],
        },
      },
      {
        title: { es: 'Durante el proceso', en: 'During the process' },
        items: {
          es: [
            'Qué es un contrato',
            'Lo que sí y lo que no debes hacer',
            'Entregar todo lo que pida el prestamista',
            'Por qué contratar un inspector y revisar la garantía',
          ],
          en: [
            'What a contract is',
            'The do’s and don’ts',
            'Giving the lender everything they ask for',
            'Why hire an inspector and review the warranty',
          ],
        },
      },
      {
        title: { es: 'El cierre', en: 'Closing' },
        items: {
          es: [
            'Quién va al cierre',
            'Qué esperar en la mesa de cierre',
            'Qué pasa después del cierre',
          ],
          en: [
            'Who attends closing',
            'What to expect at the closing table',
            'What happens after closing',
          ],
        },
      },
    ],
    guests: [],
  },
];

export function seminarBySlug(slug: string, lang: Lang): Seminar | undefined {
  return seminars.find((seminar) => seminar.slug[lang] === slug);
}
