// Home buying guide for /compradores/ and /en/buyers/. Written for Dolly in
// her own voice; structure inspired by romitorres.com, wording original.
import type { Lang } from '@/i18n';

import type { Guide } from './types';

export const buyerGuide: Record<Lang, Guide> = {
  es: {
    meta: {
      title: 'Guía para comprar casa en Florida y Kentucky | {name}',
      description:
        'Cómo comprar casa paso a paso: presupuesto, preaprobación, búsqueda, oferta, inspección y cierre. Te acompaño en español o en inglés en Tampa, Miami, Orlando, Jacksonville, Sarasota y Louisville.',
    },
    hero: {
      eyebrow: 'Comprar casa',
      title: 'Tu guía para comprar casa, de la primera idea a las llaves.',
      intro:
        'Comprar casa es una de las decisiones más grandes de tu vida. Aquí te explico cómo funciona el proceso en Florida y Kentucky, qué esperar en cada etapa y cómo te acompaño para que decidas con calma y con información.',
      formCta: 'Cuéntame qué buscas',
    },
    form: {
      eyebrow: 'Empieza aquí',
      title: 'Cuéntame qué casa tienes en mente.',
      intro:
        'Con estos datos preparo una primera conversación a tu medida: zonas que encajan con tu presupuesto, tipos de propiedad y los pasos que te faltan.',
      points: [
        'Te respondo en español o en inglés',
        'Sin compromiso',
        'Tus datos son privados',
      ],
    },
    process: {
      eyebrow: 'El proceso',
      title: 'Tres etapas, diez pasos.',
      intro:
        'Cada compra es distinta, pero casi todas siguen este camino. Abre cada paso para ver qué pasa y qué necesitas.',
    },
    phases: [
      {
        title: 'Prepárate',
        summary:
          'Antes de ver casas, aclara qué quieres y cuánto puedes pagar.',
        steps: [
          {
            title: 'Define qué buscas y para qué',
            body: 'Una casa para tu familia, una para rentar o una para el retiro piden búsquedas distintas. Antes de mirar anuncios, conviene responder unas preguntas sencillas:',
            items: [
              '¿Cuántos años piensas vivir ahí?',
              '¿Qué zonas te quedan cerca del trabajo, las escuelas o la familia?',
              '¿Qué es imprescindible y qué es solo deseable?',
              '¿Casa, townhouse o condominio?',
            ],
            note: 'Con eso claro, la búsqueda se vuelve más corta y más tranquila.',
          },
          {
            title: 'Arma un presupuesto realista',
            body: 'El precio de la casa es solo una parte. Tu pago mensual cómodo depende de tus ingresos, tus deudas y tus ahorros. Ten en cuenta:',
            items: [
              'El pago inicial y los gastos de cierre',
              'Seguro de la casa e impuestos a la propiedad',
              'Cuotas de HOA, si las hay',
              'Un fondo para mantenimiento e imprevistos',
            ],
          },
          {
            title: 'Consigue tu preaprobación',
            body: 'La preaprobación te dice cuánto te puede prestar un banco antes de buscar. Así ves solo casas que puedes pagar y los vendedores toman tu oferta en serio.',
            items: [
              'Conoces tu rango de precio real',
              'Tu oferta compite con más fuerza',
              'El cierre avanza más rápido cuando encuentras la casa',
            ],
            note: 'Como también soy oficial de préstamos hipotecarios, puedo ayudarte con la hipoteca a través de Torres & Co. Lending, sin cambiar de asesora.',
          },
        ],
      },
      {
        title: 'Encuentra y negocia',
        summary: 'Busca con método, visita con calma y ofrece con datos.',
        steps: [
          {
            title: 'Busca con una estrategia',
            body: 'Configuro alertas con tus criterios para que recibas las propiedades nuevas en cuanto salen al mercado. Filtramos por:',
            items: [
              'Presupuesto y tipo de propiedad',
              'Zona, escuelas y tiempo de traslado',
              'Lo que no puede faltar en tu casa',
              'Cómo se están vendiendo las casas en esa zona',
            ],
          },
          {
            title: 'Visita con ojo crítico',
            body: 'En una visita es fácil enamorarse de la decoración. Te ayudo a mirar lo que de verdad importa:',
            items: [
              'Estado del techo, ventanas y sistemas',
              'Distribución y luz natural',
              'El barrio de día y de noche',
              'Reglas del HOA y posibles remodelaciones',
              'Cómo se revendería en unos años',
            ],
          },
          {
            title: 'Haz una oferta sólida',
            body: 'Una buena oferta no es solo el precio. Revisamos ventas recientes de casas parecidas y armamos los términos juntos:',
            items: [
              'Precio y depósito de buena fe',
              'Tipo de financiamiento',
              'Plazos de inspección y de cierre',
              'Ayuda del vendedor con gastos de cierre, si conviene',
            ],
            note: 'Después negocio por ti para defender tus intereses hasta firmar el contrato.',
          },
        ],
      },
      {
        title: 'Del contrato a las llaves',
        summary: 'Inspecciones, avalúo y cierre, sin perder ningún plazo.',
        steps: [
          {
            title: 'Inspecciones',
            body: 'Un inspector profesional revisa la casa antes del cierre. Según la propiedad, puede incluir:',
            items: [
              'Inspección general',
              'Techo, plomería y electricidad',
              'Aire acondicionado y calefacción',
              'Plagas, cimientos y piscina',
            ],
            note: 'Si aparece algo importante, te ayudo a negociar reparaciones o un crédito.',
          },
          {
            title: 'Avalúo y aprobación final',
            body: 'Si compras con préstamo, el banco pide un avalúo para confirmar que la casa vale lo que pagas. Luego termina de revisar tu expediente. Responder rápido a cualquier documento que te pidan mantiene el cierre a tiempo.',
          },
          {
            title: 'Recorrido final',
            body: 'Pocos días antes del cierre volvemos a la casa para confirmar que:',
            items: [
              'Se hicieron las reparaciones acordadas',
              'La casa está en las condiciones pactadas',
              'Se quedan los electrodomésticos incluidos',
            ],
          },
          {
            title: 'Día de cierre',
            body: 'Firmas los documentos, cubres los fondos pendientes y recibes tus llaves. Desde ese momento, la casa es tuya.',
            note: 'Antes de transferir dinero, confirma siempre las instrucciones por teléfono con un número que ya conozcas.',
          },
        ],
      },
    ],
    costs: {
      title: 'Costos que conviene prever',
      intro: 'Además del precio de la casa, planifica estos gastos:',
      items: [
        {
          label: 'Pago inicial',
          detail: 'Desde 0 % a 20 % o más, según el programa.',
        },
        { label: 'Gastos de cierre', detail: 'Título, préstamo y registros.' },
        { label: 'Inspección y avalúo', detail: 'Se pagan antes del cierre.' },
        {
          label: 'Seguro de la casa',
          detail: 'El banco lo pide desde el primer día.',
        },
        {
          label: 'Impuestos a la propiedad',
          detail: 'Cambian según el condado.',
        },
        { label: 'HOA', detail: 'Solo si la comunidad tiene asociación.' },
        {
          label: 'Mudanza y servicios',
          detail: 'Depósitos de luz, agua e internet.',
        },
      ],
      cta: {
        label: 'Calcula tu pago mensual',
        target: 'calculators',
      },
    },
    feature: {
      title: 'Ayuda para el pago inicial',
      body: 'Muchas personas no saben que pueden calificar para programas que reducen lo que necesitan al principio. Según tus ingresos, la zona y el tipo de compra, puede haber:',
      items: [
        'Subsidios que no se devuelven',
        'Segundas hipotecas perdonables o de pago diferido',
        'Programas de Florida Housing y de Kentucky Housing',
        'Ayudas de tu ciudad, tu condado o tu empleador',
      ],
      cta: {
        label: 'Ver programas de ayuda',
        target: 'loanPrograms',
        hash: 'down-payment-assistance',
      },
    },
    tips: {
      title: 'Consejos si compras por primera vez',
      items: [
        'Consigue tu preaprobación antes de enamorarte de una casa.',
        'No abras tarjetas ni pidas créditos nuevos durante la compra.',
        'Evita compras grandes, como un carro, hasta después del cierre.',
        'No cambies de trabajo sin hablar antes con tu loan officer.',
        'Guarda un colchón para imprevistos después de mudarte.',
        'Pregunta todo lo que no entiendas: no hay preguntas tontas.',
      ],
    },
    faq: {
      title: 'Preguntas frecuentes de compradores',
      items: [
        {
          question: '¿Me conviene más comprar que rentar?',
          answer:
            'Depende de cuánto tiempo piensas quedarte. La renta suele subir cada año; con un préstamo de tasa fija, tu pago de capital e intereses no cambia y cada mes construyes patrimonio. Si piensas mudarte pronto, rentar puede tener más sentido. Lo revisamos con tus números.',
        },
        {
          question: '¿Cuánta casa puedo pagar?',
          answer:
            'Depende de tus ingresos, tus deudas, tus ahorros y tu crédito. La forma más precisa de saberlo es una preaprobación; mientras tanto, la calculadora de asequibilidad te da una idea.',
        },
        {
          question: '¿Cuándo debo pedir la preaprobación?',
          answer:
            'Antes de empezar a ver casas. Así conoces tu rango de precio y, cuando encuentres la casa, tu oferta llega respaldada. Muchos vendedores ni siquiera consideran ofertas sin preaprobación.',
        },
        {
          question: '¿Cómo sé que no estoy pagando de más?',
          answer:
            'Antes de ofrecer reviso ventas recientes de casas parecidas en la misma zona. Además, si compras con préstamo, el avalúo del banco es una segunda revisión del valor.',
        },
        {
          question: '¿Cuánto tarda comprar una casa?',
          answer:
            'Con la preaprobación lista, desde el contrato hasta el cierre suelen pasar entre 30 y 45 días. La búsqueda puede tomar semanas o meses, según el mercado y lo que busques.',
        },
        {
          question: '¿Cuándo me puedo mudar?',
          answer:
            'Normalmente el mismo día del cierre, cuando recibes las llaves, salvo que en el contrato se haya acordado otra fecha.',
        },
      ],
    },
    why: {
      eyebrow: 'Por qué comprar conmigo',
      title: 'Una sola asesora para tu casa y tu hipoteca.',
      body: 'Soy broker, REALTOR® y oficial de préstamos hipotecarios. Desde 2018 acompaño a familias e inversionistas en Florida y Kentucky, y te explico cada paso con claridad.',
      items: [
        'Bienes raíces e hipotecas con una sola persona',
        'Atención en español y en inglés',
        'Conocimiento de Tampa, Miami, Orlando, Jacksonville, Sarasota y Louisville',
        'Negociación firme a tu favor',
        'Comunicación clara de principio a fin',
      ],
    },
    closing: {
      title: '¿Listo para dar el primer paso?',
      body: 'Agenda una consulta y armamos juntos tu plan de compra.',
    },
  },
  en: {
    meta: {
      title: 'Home Buying Guide for Florida and Kentucky | {name}',
      description:
        'How to buy a home step by step: budget, pre-approval, search, offer, inspection and closing. I guide you in English or Spanish in Tampa, Miami, Orlando, Jacksonville, Sarasota and Louisville.',
    },
    hero: {
      eyebrow: 'Buying a home',
      title: 'Your guide to buying a home, from first idea to keys.',
      intro:
        'Buying a home is one of the biggest decisions you will make. Here I explain how the process works in Florida and Kentucky, what to expect at each stage and how I guide you so you can decide calmly and with good information.',
      formCta: 'Tell me what you need',
    },
    form: {
      eyebrow: 'Start here',
      title: 'Tell me about the home you have in mind.',
      intro:
        'With these details I prepare a first conversation around you: areas that fit your budget, property types and the steps you still need.',
      points: [
        'I reply in English or Spanish',
        'No obligation',
        'Your details stay private',
      ],
    },
    process: {
      eyebrow: 'The process',
      title: 'Three stages, ten steps.',
      intro:
        'Every purchase is different, but most follow this path. Open each step to see what happens and what you need.',
    },
    phases: [
      {
        title: 'Get ready',
        summary:
          'Before touring homes, get clear on what you want and what you can afford.',
        steps: [
          {
            title: 'Define what you want and why',
            body: 'A home for your family, a rental or a place to retire call for different searches. Before browsing listings, answer a few simple questions:',
            items: [
              'How many years do you plan to live there?',
              'Which areas are close to work, schools or family?',
              'What is a must-have and what is a nice-to-have?',
              'House, townhouse or condo?',
            ],
            note: 'With that settled, the search gets shorter and calmer.',
          },
          {
            title: 'Build a realistic budget',
            body: 'The price of the home is only part of it. A comfortable monthly payment depends on your income, debts and savings. Keep in mind:',
            items: [
              'Down payment and closing costs',
              'Homeowners insurance and property taxes',
              'HOA dues, if any',
              'A fund for maintenance and surprises',
            ],
          },
          {
            title: 'Get pre-approved',
            body: 'A pre-approval tells you how much a lender may lend you before you shop. You only see homes you can afford, and sellers take your offer seriously.',
            items: [
              'You know your real price range',
              'Your offer competes with more strength',
              'Closing moves faster once you find the home',
            ],
            note: 'Because I am also a mortgage loan originator, I can help with your loan through Torres & Co. Lending without changing advisors.',
          },
        ],
      },
      {
        title: 'Find and negotiate',
        summary: 'Search with a plan, tour with care and offer with data.',
        steps: [
          {
            title: 'Search with a strategy',
            body: 'I set up alerts with your criteria so you see new listings as soon as they hit the market. We filter by:',
            items: [
              'Budget and property type',
              'Area, schools and commute',
              'Your must-haves',
              'How homes are selling in that area',
            ],
          },
          {
            title: 'Tour with a critical eye',
            body: 'On a tour it is easy to fall for the décor. I help you look at what really matters:',
            items: [
              'Condition of the roof, windows and systems',
              'Layout and natural light',
              'The neighborhood by day and by night',
              'HOA rules and possible renovations',
              'How it would resell in a few years',
            ],
          },
          {
            title: 'Make a strong offer',
            body: 'A good offer is more than the price. We review recent sales of similar homes and build the terms together:',
            items: [
              'Price and earnest money deposit',
              'Financing type',
              'Inspection and closing timelines',
              'Seller help with closing costs, when it makes sense',
            ],
            note: 'Then I negotiate for you to protect your interests until the contract is signed.',
          },
        ],
      },
      {
        title: 'From contract to keys',
        summary:
          'Inspections, appraisal and closing, without missing a deadline.',
        steps: [
          {
            title: 'Inspections',
            body: 'A professional inspector reviews the home before closing. Depending on the property, this can include:',
            items: [
              'General inspection',
              'Roof, plumbing and electrical',
              'Air conditioning and heating',
              'Pests, foundation and pool',
            ],
            note: 'If something important comes up, I help you negotiate repairs or a credit.',
          },
          {
            title: 'Appraisal and final approval',
            body: 'If you finance, the lender orders an appraisal to confirm the home is worth what you pay. Then it finishes reviewing your file. Answering any document request quickly keeps closing on time.',
          },
          {
            title: 'Final walk-through',
            body: 'A few days before closing we visit the home again to confirm that:',
            items: [
              'Agreed repairs were completed',
              'The home is in the agreed condition',
              'Included appliances are still there',
            ],
          },
          {
            title: 'Closing day',
            body: 'You sign the documents, cover the remaining funds and get your keys. From that moment, the home is yours.',
            note: 'Before wiring money, always confirm the instructions by phone using a number you already know.',
          },
        ],
      },
    ],
    costs: {
      title: 'Costs to plan for',
      intro: 'Beyond the price of the home, plan for these expenses:',
      items: [
        {
          label: 'Down payment',
          detail: 'From 0% to 20% or more, depending on the program.',
        },
        { label: 'Closing costs', detail: 'Title, loan and recording fees.' },
        { label: 'Inspection and appraisal', detail: 'Paid before closing.' },
        {
          label: 'Homeowners insurance',
          detail: 'Required by the lender from day one.',
        },
        { label: 'Property taxes', detail: 'They vary by county.' },
        { label: 'HOA', detail: 'Only if the community has an association.' },
        {
          label: 'Moving and utilities',
          detail: 'Power, water and internet deposits.',
        },
      ],
      cta: {
        label: 'Estimate your monthly payment',
        target: 'calculators',
      },
    },
    feature: {
      title: 'Down payment assistance',
      body: 'Many buyers do not know they may qualify for programs that lower what they need upfront. Depending on income, location and type of purchase, there may be:',
      items: [
        'Grants that do not need to be repaid',
        'Forgivable or deferred second mortgages',
        'Florida Housing and Kentucky Housing programs',
        'Help from your city, county or employer',
      ],
      cta: {
        label: 'See assistance programs',
        target: 'loanPrograms',
        hash: 'down-payment-assistance',
      },
    },
    tips: {
      title: 'Tips for first-time buyers',
      items: [
        'Get pre-approved before you fall for a home.',
        'Do not open new cards or credit lines while you buy.',
        'Hold off on big purchases, like a car, until after closing.',
        'Do not change jobs without talking to your loan officer first.',
        'Keep a cushion for surprises after you move in.',
        'Ask anything you do not understand: there are no silly questions.',
      ],
    },
    faq: {
      title: 'Buyer questions',
      items: [
        {
          question: 'Is it better to buy or to rent?',
          answer:
            'It depends on how long you plan to stay. Rent usually goes up every year; with a fixed-rate loan your principal and interest payment stays the same and you build equity every month. If you expect to move soon, renting may make more sense. We review it with your numbers.',
        },
        {
          question: 'How much home can I afford?',
          answer:
            'It depends on your income, debts, savings and credit. The most accurate way to know is a pre-approval; meanwhile, the affordability calculator gives you an idea.',
        },
        {
          question: 'When should I get pre-approved?',
          answer:
            'Before you start touring homes. You will know your price range and, when you find the home, your offer arrives backed. Many sellers will not consider offers without a pre-approval.',
        },
        {
          question: 'How do I know I am not overpaying?',
          answer:
            'Before making an offer I review recent sales of similar homes in the same area. And if you finance, the lender’s appraisal is a second check on value.',
        },
        {
          question: 'How long does buying a home take?',
          answer:
            'With your pre-approval ready, contract to closing usually takes 30 to 45 days. The search can take weeks or months, depending on the market and what you want.',
        },
        {
          question: 'When can I move in?',
          answer:
            'Usually on closing day, once you get the keys, unless the contract set a different date.',
        },
      ],
    },
    why: {
      eyebrow: 'Why buy with me',
      title: 'One advisor for your home and your mortgage.',
      body: 'I am a broker, REALTOR® and mortgage loan originator. Since 2018 I have guided families and investors in Florida and Kentucky, explaining every step clearly.',
      items: [
        'Real estate and mortgages with one person',
        'Service in English and Spanish',
        'Local knowledge of Tampa, Miami, Orlando, Jacksonville, Sarasota and Louisville',
        'Firm negotiation on your side',
        'Clear communication from start to finish',
      ],
    },
    closing: {
      title: 'Ready to take the first step?',
      body: 'Book a consultation and we will build your buying plan together.',
    },
  },
};
