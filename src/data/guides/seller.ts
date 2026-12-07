// Home selling guide for /vendedores/ and /en/sellers/. Written for Dolly in
// her own voice; structure inspired by romitorres.com, wording original.
import type { Lang } from '@/i18n';

import type { Guide } from './types';

export const sellerGuide: Record<Lang, Guide> = {
  es: {
    meta: {
      title: 'Guía para vender tu casa en Florida y Kentucky | {name}',
      description:
        'Cómo vender tu casa paso a paso: valoración, preparación, precio, marketing, ofertas, negociación y cierre. Pide tu valoración gratis con {name}.',
    },
    hero: {
      eyebrow: 'Vender tu casa',
      title: 'Vende tu casa con un plan, no con suerte.',
      intro:
        'Vender bien es mucho más que poner un letrero. Es preparar la casa, ponerle el precio correcto, mostrarla a los compradores adecuados y negociar cada detalle hasta el cierre. Aquí te explico cómo lo hago contigo.',
      formCta: 'Pide tu valoración gratis',
    },
    form: {
      eyebrow: 'Valoración gratis',
      title: '¿Cuánto vale tu casa hoy?',
      intro:
        'Te preparo un análisis con ventas recientes de casas parecidas en tu zona, la competencia activa y un rango de precio sugerido. Sin costo y sin compromiso.',
      points: [
        'Basado en ventas reales de tu zona',
        'Sin costo ni compromiso',
        'Te respondo en español o en inglés',
      ],
    },
    process: {
      eyebrow: 'El proceso',
      title: 'Tres etapas, ocho pasos.',
      intro:
        'Así se ve una venta de principio a fin. Abre cada paso para ver qué hacemos y qué necesitas tú.',
    },
    phases: [
      {
        title: 'Antes de publicar',
        summary: 'Conoce el valor real, prepara la casa y define el precio.',
        steps: [
          {
            title: 'Conoce el valor real de tu casa',
            body: 'Empiezo con un análisis comparativo de mercado (CMA). Miro lo que de verdad mueve el precio:',
            items: [
              'Ubicación, tamaño y antigüedad',
              'Estado de la casa y mejoras recientes',
              'Ventas recientes de casas parecidas',
              'Cuántas casas compiten hoy con la tuya',
            ],
          },
          {
            title: 'Prepara la casa para venderla',
            body: 'La primera impresión se forma en línea, en las fotos. Cambios sencillos pueden atraer a muchos más compradores:',
            items: [
              'Despejar y limpiar a fondo',
              'Pintura en tonos neutros',
              'Reparaciones pequeñas pendientes',
              'Jardín y fachada cuidados',
              'Buena iluminación y, si conviene, staging',
            ],
            note: 'Te digo qué vale la pena hacer y qué no, para no gastar de más.',
          },
          {
            title: 'Define un precio estratégico',
            body: 'El precio de salida es una de las decisiones más importantes. Una casa con precio alto recibe menos visitas, pasa más tiempo en el mercado y suele terminar con rebajas. Un precio bien pensado atrae más compradores y mejores ofertas.',
          },
        ],
      },
      {
        title: 'En el mercado',
        summary: 'Marketing, visitas y ofertas, con todo bajo control.',
        steps: [
          {
            title: 'Marketing que llega a compradores reales',
            body: 'Tu casa merece la mayor exposición posible. Según la propiedad, el plan puede incluir:',
            items: [
              'Fotografía profesional',
              'Publicación en el MLS y portales',
              'Anuncios en redes sociales',
              'Campañas por email',
              'Open houses cuando convienen',
              'Contacto directo con agentes de compradores',
            ],
          },
          {
            title: 'Visitas',
            body: 'Coordino las visitas y te paso la opinión de cada comprador. Mientras más fácil sea ver la casa, más oportunidades tienes de venderla bien.',
          },
          {
            title: 'Ofertas y negociación',
            body: 'El precio no lo es todo. Comparamos cada oferta completa:',
            items: [
              'Precio y tipo de financiamiento',
              'Pago inicial y depósito de buena fe',
              'Plazos de inspección y de cierre',
              'Contingencias y pedidos de ayuda con gastos',
            ],
            note: 'Después negocio por ti precio, reparaciones, gastos y fechas.',
          },
        ],
      },
      {
        title: 'Hasta el cierre',
        summary: 'Inspección, avalúo y cierre, sin sorpresas.',
        steps: [
          {
            title: 'Inspección y avalúo',
            body: 'Con la oferta aceptada, el comprador suele inspeccionar la casa y, si usa préstamo, su banco pide un avalúo. Te acompaño con:',
            items: [
              'Pedidos de reparación',
              'Negociación de créditos',
              'Dudas sobre el avalúo',
              'Fechas límite del contrato',
            ],
          },
          {
            title: 'Cierre',
            body: 'Coordino con la compañía de título, el banco del comprador y los demás agentes para que el día del cierre todo esté listo. Revisamos juntos los números finales antes de firmar.',
          },
        ],
      },
    ],
    costs: {
      title: 'Costos de vender',
      intro:
        'Antes de publicar te muestro cuánto te quedaría. Estos son los gastos más comunes:',
      items: [
        {
          label: 'Comisiones de bienes raíces',
          detail: 'Se acuerdan por escrito desde el inicio.',
        },
        {
          label: 'Título y cierre',
          detail: 'Cargos de la compañía de título.',
        },
        {
          label: 'Impuestos de transferencia',
          detail: 'Según el estado y el condado.',
        },
        {
          label: 'Saldo de tu hipoteca',
          detail: 'Se paga con el dinero de la venta.',
        },
        {
          label: 'Cargos del HOA',
          detail: 'Si la casa está en una asociación.',
        },
        {
          label: 'Reparaciones o créditos',
          detail: 'Solo si se negocian con el comprador.',
        },
        { label: 'Mudanza', detail: 'Planifícala con la fecha de cierre.' },
      ],
      cta: {
        label: 'Calcula tu ganancia neta',
        target: 'calculators',
      },
    },
    feature: {
      title: '¿Vendes y compras al mismo tiempo?',
      body: 'Es una de las situaciones más comunes y más delicadas. Coordinamos las dos operaciones para que no tengas que mudarte dos veces. Si lo necesitas, un préstamo puente te permite comprar antes de vender.',
      cta: {
        label: 'Ver préstamos puente',
        target: 'loanPrograms',
        hash: 'specialty',
      },
    },
    tips: {
      title: 'Consejos para vender mejor',
      items: [
        'Pon el precio correcto desde el primer día.',
        'Haz las reparaciones pequeñas antes de las fotos.',
        'Mantén la casa limpia y lista para visitas.',
        'Sé flexible con los horarios de visita.',
        'Decide con datos del mercado, no solo con el corazón.',
        'Ten tus documentos a mano: escritura, HOA y garantías.',
      ],
    },
    faq: {
      title: 'Preguntas frecuentes de vendedores',
      items: [
        {
          question: '¿Cuánto tarda vender una casa?',
          answer:
            'Depende sobre todo del precio y del mercado de tu zona. Una casa bien preparada y con precio correcto se vende más rápido; ningún marketing compensa un precio alto. Desde el contrato hasta el cierre suelen pasar entre 30 y 45 días.',
        },
        {
          question: '¿Cuánto vale mi casa?',
          answer:
            'Te preparo una valoración gratis con ventas recientes de casas parecidas en tu zona y la competencia activa. Con eso definimos juntos el precio de salida.',
        },
        {
          question: '¿Tengo que reparar todo antes de vender?',
          answer:
            'No. Te recomiendo solo lo que aumenta el interés o evita problemas en la inspección. Algunas casas se venden mejor tal como están, a compradores o inversionistas que buscan remodelar.',
        },
        {
          question: '¿Cuánto dinero me queda al vender?',
          answer:
            'Antes de publicar te muestro una estimación de tu ganancia neta: precio esperado menos el saldo de tu hipoteca y los gastos de venta. La calculadora de ganancias te da una primera idea.',
        },
        {
          question: '¿Puedo vender mi casa si tiene inquilinos?',
          answer:
            'Sí. Hay que respetar el contrato de renta y coordinar las visitas con el inquilino. Lo planificamos juntos para que la venta avance sin conflictos.',
        },
      ],
    },
    why: {
      eyebrow: 'Por qué vender conmigo',
      title: 'Estrategia, marketing y negociación de tu lado.',
      body: 'Soy Broker Hipotecaria, Experta en Bienes Raíces y REALTOR® desde 2018 en Florida y Kentucky. Te doy consejos honestos, un plan claro y te mantengo al tanto de cada paso.',
      items: [
        'Precio basado en datos reales',
        'Marketing profesional',
        'Negociación firme',
        'Atención en español y en inglés',
        'Acompañamiento desde la publicación hasta el cierre',
      ],
    },
    closing: {
      title: '¿Hablamos de tu venta?',
      body: 'Agenda una consulta y te explico cómo vender tu casa en tu mercado.',
    },
  },
  en: {
    meta: {
      title: 'Home Selling Guide for Florida and Kentucky | {name}',
      description:
        'How to sell your home step by step: valuation, preparation, pricing, marketing, offers, negotiation and closing. Request your free home valuation with {name}.',
    },
    hero: {
      eyebrow: 'Selling a home',
      title: 'Sell your home with a plan, not with luck.',
      intro:
        'Selling well is much more than a yard sign. It means preparing the home, pricing it right, showing it to the right buyers and negotiating every detail through closing. Here I explain how I do it with you.',
      formCta: 'Request your free valuation',
    },
    form: {
      eyebrow: 'Free valuation',
      title: 'What is your home worth today?',
      intro:
        'I prepare an analysis with recent sales of similar homes in your area, the active competition and a suggested price range. Free and with no obligation.',
      points: [
        'Based on real sales in your area',
        'Free, no obligation',
        'I reply in English or Spanish',
      ],
    },
    process: {
      eyebrow: 'The process',
      title: 'Three stages, eight steps.',
      intro:
        'This is what a sale looks like from start to finish. Open each step to see what we do and what you need.',
    },
    phases: [
      {
        title: 'Before listing',
        summary: 'Know the real value, prepare the home and set the price.',
        steps: [
          {
            title: 'Know your home’s real value',
            body: 'I start with a comparative market analysis (CMA). I look at what really moves the price:',
            items: [
              'Location, size and age',
              'Condition and recent upgrades',
              'Recent sales of similar homes',
              'How many homes compete with yours today',
            ],
          },
          {
            title: 'Get the home ready to sell',
            body: 'First impressions happen online, in the photos. Simple changes can attract many more buyers:',
            items: [
              'Declutter and deep clean',
              'Neutral paint colors',
              'Small pending repairs',
              'A tidy yard and front entry',
              'Good lighting and, when it helps, staging',
            ],
            note: 'I tell you what is worth doing and what is not, so you do not overspend.',
          },
          {
            title: 'Set a strategic price',
            body: 'The list price is one of the most important decisions. An overpriced home gets fewer showings, sits longer and often ends with price cuts. A well-reasoned price attracts more buyers and better offers.',
          },
        ],
      },
      {
        title: 'On the market',
        summary: 'Marketing, showings and offers, all under control.',
        steps: [
          {
            title: 'Marketing that reaches real buyers',
            body: 'Your home deserves the widest exposure. Depending on the property, the plan can include:',
            items: [
              'Professional photography',
              'MLS and portal listings',
              'Social media ads',
              'Email campaigns',
              'Open houses when they help',
              'Direct outreach to buyer agents',
            ],
          },
          {
            title: 'Showings',
            body: 'I coordinate showings and share each buyer’s feedback. The easier the home is to see, the more chances you have to sell it well.',
          },
          {
            title: 'Offers and negotiation',
            body: 'Price is not everything. We compare each full offer:',
            items: [
              'Price and financing type',
              'Down payment and earnest money',
              'Inspection and closing timelines',
              'Contingencies and requests for help with costs',
            ],
            note: 'Then I negotiate price, repairs, costs and dates for you.',
          },
        ],
      },
      {
        title: 'Through closing',
        summary: 'Inspection, appraisal and closing, without surprises.',
        steps: [
          {
            title: 'Inspection and appraisal',
            body: 'Once the offer is accepted, the buyer usually inspects the home and, if financing, their lender orders an appraisal. I help you with:',
            items: [
              'Repair requests',
              'Negotiating credits',
              'Appraisal questions',
              'Contract deadlines',
            ],
          },
          {
            title: 'Closing',
            body: 'I coordinate with the title company, the buyer’s lender and the other agents so everything is ready on closing day. We review the final numbers together before you sign.',
          },
        ],
      },
    ],
    costs: {
      title: 'Costs of selling',
      intro:
        'Before listing, I show you what you would take home. These are the most common expenses:',
      items: [
        {
          label: 'Real estate commissions',
          detail: 'Agreed in writing from the start.',
        },
        { label: 'Title and closing', detail: 'Title company fees.' },
        {
          label: 'Transfer taxes',
          detail: 'Depending on the state and county.',
        },
        { label: 'Mortgage payoff', detail: 'Paid from the sale proceeds.' },
        { label: 'HOA fees', detail: 'If the home is in an association.' },
        {
          label: 'Repairs or credits',
          detail: 'Only if negotiated with the buyer.',
        },
        { label: 'Moving', detail: 'Plan it around the closing date.' },
      ],
      cta: {
        label: 'Estimate your net proceeds',
        target: 'calculators',
      },
    },
    feature: {
      title: 'Selling and buying at the same time?',
      body: 'It is one of the most common and most delicate situations. We coordinate both transactions so you do not have to move twice. If you need it, a bridge loan lets you buy before you sell.',
      cta: {
        label: 'See bridge loans',
        target: 'loanPrograms',
        hash: 'specialty',
      },
    },
    tips: {
      title: 'Tips to sell better',
      items: [
        'Price it right from day one.',
        'Do small repairs before the photos.',
        'Keep the home clean and ready for showings.',
        'Be flexible with showing times.',
        'Decide with market data, not only with your heart.',
        'Keep your documents handy: deed, HOA and warranties.',
      ],
    },
    faq: {
      title: 'Seller questions',
      items: [
        {
          question: 'How long does it take to sell a home?',
          answer:
            'It depends mostly on price and your local market. A well-prepared, well-priced home sells faster; no marketing makes up for a high price. Contract to closing usually takes 30 to 45 days.',
        },
        {
          question: 'What is my home worth?',
          answer:
            'I prepare a free valuation with recent sales of similar homes in your area and the active competition. With that, we set the list price together.',
        },
        {
          question: 'Do I have to fix everything before selling?',
          answer:
            'No. I only recommend what raises interest or avoids inspection problems. Some homes sell better as they are, to buyers or investors looking to renovate.',
        },
        {
          question: 'How much will I take home?',
          answer:
            'Before listing, I show you an estimate of your net proceeds: expected price minus your mortgage payoff and selling costs. The proceeds calculator gives you a first idea.',
        },
        {
          question: 'Can I sell my home if it has tenants?',
          answer:
            'Yes. The lease must be respected and showings coordinated with the tenant. We plan it together so the sale moves forward smoothly.',
        },
      ],
    },
    why: {
      eyebrow: 'Why sell with me',
      title: 'Strategy, marketing and negotiation on your side.',
      body: 'I have been a Mortgage Broker, Real Estate Expert and REALTOR® in Florida and Kentucky since 2018. I give you honest advice, a clear plan and keep you informed at every step.',
      items: [
        'Pricing based on real data',
        'Professional marketing',
        'Firm negotiation',
        'Service in English and Spanish',
        'Support from listing through closing',
      ],
    },
    closing: {
      title: 'Shall we talk about your sale?',
      body: 'Book a consultation and I will explain how to sell your home in your market.',
    },
  },
};
