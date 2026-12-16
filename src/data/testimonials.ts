// Client reviews, copied from the testimonials on the current dolly.realtor
// home (the first three, used by the Home wall) and elitekyhomes.com.
// On the old site the quotes used another surname: {name} keeps them on site.name.
// Each quote keeps its original language; the other one is our translation.
// TODO: confirm with Dolly before launch; add Zillow reviews if she has them.
import type { Lang } from '@/i18n';

export type Testimonial = {
  id: string;
  author: string;
  // City and state, or just "FL" when the review does not say (most of
  // Dolly's clients are in Florida).
  location: string;
  // Stars the client gave, out of 5.
  rating: number;
  // Language the client wrote in; the other one is shown as a translation.
  original: Lang;
  // Short line for the wall tile.
  excerpt: Record<Lang, string>;
  quote: Record<Lang, string>;
};

export const testimonials: Testimonial[] = [
  {
    id: 'alexis-molina',
    // The review itself says "Five stars all the way!".
    rating: 5,
    author: 'Alexis Molina',
    location: 'Tampa, FL',
    original: 'en',
    excerpt: {
      en: '“She made my first home feel effortless.”',
      es: '“Hizo que comprar mi primera casa fuera fácil.”',
    },
    quote: {
      en: 'I had an amazing experience working with {name} as my realtor. She guided me through the entire process of buying my first home and made it feel effortless. Her expertise, responsiveness, and attention to detail were exceptional. Dolly was always available to answer my questions and provide valuable insights. Thanks to her, I found the perfect home and closed the deal without any hassle. I highly recommend {name} and her team to anyone looking for a reliable and dedicated realtor. Five stars all the way! Best realtor in Tampa FL.',
      es: 'Tuve una experiencia increíble trabajando con {name} como mi realtor. Me guio en todo el proceso de comprar mi primera casa y lo hizo sentir fácil. Su experiencia, su rapidez para responder y su atención al detalle fueron excepcionales. Dolly siempre estuvo disponible para responder mis preguntas y darme consejos valiosos. Gracias a ella encontré la casa perfecta y cerré sin ningún problema. Recomiendo mucho a {name} y a su equipo a cualquiera que busque una realtor confiable y dedicada. ¡Cinco estrellas! La mejor realtor de Tampa, FL.',
    },
  },
  {
    id: 'libertad-labastida',
    // TODO: confirm the star count with Dolly (her Google average is 5.0).
    rating: 5,
    author: 'Libertad Labastida',
    location: 'Brandon, FL',
    original: 'es',
    excerpt: {
      es: '“¡Qué diferencia! Se los recomiendo al 100 %.”',
      en: '“What a difference! I recommend them 100%.”',
    },
    quote: {
      es: 'Qué buen equipo. Muy profesionales, educados y con mucha experiencia. Compré mi casa con Romi y Dolly en Brandon, Florida, después de haber tenido muy mala experiencia con otro realtor. ¡Qué diferencia! Se los recomiendo al 100 %.',
      en: 'What a great team. Very professional, polite, and very experienced. I bought my home with Romi and Dolly in Brandon, Florida, after a very bad experience with another realtor. What a difference! I recommend them 100%.',
    },
  },
  {
    id: 'balaguer-mayli',
    // TODO: confirm the star count with Dolly (her Google average is 5.0).
    rating: 5,
    author: 'Balaguer Mayli',
    location: 'FL',
    original: 'en',
    excerpt: {
      en: '“Being bilingual helped us understand every step.”',
      es: '“Que sea bilingüe nos ayudó a entender cada paso.”',
    },
    quote: {
      en: '{name} was extremely responsive to my initial inquiry about our home for sale and followed up with a very nice in person meeting. Dolly walked through their process and answered any and all questions we had about the process. The process of getting our house listed was very simple and straightforward. Being a bilingual realtor helped us a lot to fully understand and streamline the process. Without a doubt best realtor we could have chosen to sell our house. We are beyond thankful. Thank you Dolly.',
      es: '{name} respondió muy rápido a mi primera consulta sobre la venta de nuestra casa y luego nos reunimos en persona, una reunión muy agradable. Dolly nos explicó su proceso y respondió todas las preguntas que teníamos. Poner nuestra casa a la venta fue muy simple y claro. Que sea una realtor bilingüe nos ayudó mucho a entender todo y a agilizar el proceso. Sin duda, la mejor realtor que pudimos elegir para vender nuestra casa. Estamos más que agradecidos. Gracias, Dolly.',
    },
  },
  // From the testimonials on elitekyhomes.com (no rating shown there).
  {
    id: 'berytt-perez-hernandez',
    // TODO: confirm the star count with Dolly (her Google average is 5.0).
    rating: 5,
    author: 'Berytt Perez Hernandez',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“En menos de un mes hicimos realidad nuestro sueño.”',
      en: '“In less than a month we made our dream come true.”',
    },
    quote: {
      es: 'Muy satisfecha con Elite KY Homes. {name}, excelente profesional: en menos de un mes hicimos realidad nuestro sueño. Se las recomiendo al 100 %. Muchas gracias.',
      en: 'Very happy with Elite KY Homes. {name} is an excellent professional: in less than a month we made our dream come true. I recommend her 100%. Thank you so much.',
    },
  },
  {
    id: 'monica-robles',
    // TODO: confirm the star count with Dolly (her Google average is 5.0).
    rating: 5,
    author: 'Mónica Robles',
    location: 'FL',
    original: 'en',
    excerpt: {
      en: '“One of the best realtors that I ever worked with.”',
      es: '“Una de las mejores realtors con las que he trabajado.”',
    },
    quote: {
      en: 'Awesome experience, great help. Dolly has been one of the best realtors that I ever worked with. We found the house of our dreams.',
      es: 'Una experiencia increíble y una gran ayuda. Dolly ha sido una de las mejores realtors con las que he trabajado. Encontramos la casa de nuestros sueños.',
    },
  },
  // From Dolly's Google Business profile (5.0, 254 reviews), read on
  // 2026-12-06. Only clients who bought or sold with her; seminar-only
  // reviews are left out. Old surnames in the text become {name}.
  {
    id: 'yissy-rodriguez',
    rating: 5,
    author: 'Yissy Rodriguez',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Siempre cuidando nuestros intereses y sin presionarnos.”',
      en: '“Always looking out for us, never pressuring us.”',
    },
    quote: {
      es: 'Quiero recomendar totalmente a esta realtor por su excelente trabajo. Desde el primer momento fue muy profesional, paciente y siempre estuvo dispuesta a explicarnos todo paso a paso, especialmente porque era nuestra primera experiencia en el proceso. Nos ayudó a encontrar exactamente lo que buscábamos, siempre cuidando nuestros intereses y sin presionarnos en ningún momento. Su conocimiento del mercado y su honestidad nos dieron mucha confianza durante toda la compra. Además, siempre estuvo disponible para responder nuestras preguntas y hacer que todo el proceso fuera mucho más fácil y tranquilo. Sin duda la recomiendo al 100 % a cualquier persona que esté buscando comprar o vender propiedad. ¡Una excelente experiencia!',
      en: 'I fully recommend this realtor for her excellent work. From the very first moment she was very professional, patient, and always willing to explain everything step by step, especially because it was our first time going through the process. She helped us find exactly what we were looking for, always looking out for our interests and never pressuring us. Her knowledge of the market and her honesty gave us a lot of confidence throughout the purchase. She was also always available to answer our questions and make the whole process much easier and calmer. I recommend her 100% to anyone looking to buy or sell a property. An excellent experience!',
    },
  },
  {
    id: 'marlenis-perez-flores',
    rating: 5,
    author: 'Marlenis Pérez Flores',
    location: 'Tampa Bay, FL',
    original: 'en',
    excerpt: {
      en: '“The best decision I could have made!”',
      es: '“¡La mejor decisión que pude tomar!”',
    },
    quote: {
      en: 'Working with Realtor {name} was the BEST decision I could have made! She guided me step by step through the home buying process and made everything so simple. As a first-time homebuyer, I was nervous, but Dolly explained every detail, connected me with the right lender, and negotiated an amazing deal. She truly knows the Tampa Bay market and has unmatched experience as both a Realtor and Loan Officer. If you’re looking for someone honest, knowledgeable, and who genuinely cares about helping you achieve your dream of owning a home, I highly recommend Dolly!',
      es: '¡Trabajar con la realtor {name} fue la MEJOR decisión que pude tomar! Me guio paso a paso en el proceso de compra y lo hizo todo muy sencillo. Como compradora primeriza estaba nerviosa, pero Dolly me explicó cada detalle, me conectó con el prestamista adecuado y negoció un trato increíble. Conoce de verdad el mercado de Tampa Bay y tiene una experiencia inigualable como realtor y como loan officer. Si buscas a alguien honesto, que sabe lo que hace y que de verdad se preocupa por ayudarte a cumplir el sueño de tener casa propia, ¡te recomiendo mucho a Dolly!',
    },
  },
  {
    id: 'patricia-pedroso',
    rating: 5,
    author: 'Patricia Pedroso',
    location: 'Kentucky → Florida',
    original: 'es',
    excerpt: {
      es: '“Vender en Kentucky y comprar en Florida se hizo muy fácil.”',
      en: '“Selling in Kentucky and buying in Florida became easy.”',
    },
    quote: {
      es: 'No pudimos escoger a una mejor realtor para vender en Kentucky y comprar nuestra nueva casita en la Florida. Hacer cualquiera de estas dos cosas es un dolor de cabeza, pero gracias a ella todo se hizo muy fácil. Trabajar con {name} es decir confianza, seguridad, lealtad; la verdad es que es única. Gracias por hacer cada día que personas como nosotros hagamos uno de nuestros sueños realidad.',
      en: 'We couldn’t have chosen a better realtor to sell in Kentucky and buy our new little home in Florida. Doing either of those things is a headache, but thanks to her everything became very easy. Working with {name} means trust, security, and loyalty; she is truly one of a kind. Thank you for helping people like us make one of our dreams come true every day.',
    },
  },
  {
    id: 'gilbert-roque',
    rating: 5,
    author: 'Gilbert Roque',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Sus habilidades de negociación fueron de primer nivel.”',
      en: '“Her negotiation skills were top-notch.”',
    },
    quote: {
      es: 'Mi experiencia con {name} comprando mi primera propiedad ha sido excelente de principio a fin. Siempre muy profesional; sus habilidades de negociación fueron de primer nivel y buscó formas de conseguirnos el mejor trato posible. Se aseguró de que se cuidara cada detalle, desde organizar inspecciones hasta investigar posibles problemas con una propiedad. 100 % recomendada.',
      en: 'My experience with {name} buying my first property was excellent from start to finish. Always very professional; her negotiation skills were top-notch and she looked for ways to get us the best possible deal. She made sure every detail was taken care of, from scheduling inspections to looking into possible issues with a property. 100% recommended.',
    },
  },
  {
    id: 'maria-garcia',
    rating: 5,
    author: 'Maria García',
    location: 'FL',
    original: 'en',
    excerpt: {
      en: '“Buying with Dolly was a 10/10 experience.”',
      es: '“Comprar con Dolly fue una experiencia 10/10.”',
    },
    // She posted both versions herself; the Spanish one is hers.
    quote: {
      en: 'Buying with Dolly was a 10/10 experience. She’s very friendly and caring. What I loved about her was that if there was a problem she would always find a solution. She helped me buy my house and I’m very happy with everything she did for me. I definitely recommend her. God bless you, Dolly!',
      es: 'Comprar con Dolly fue una experiencia 10/10. Es muy amable y cariñosa. Lo que me encantaba de ella era que, si había un problema, siempre encontraba una solución. Ella me ayudó a comprar mi casa y estoy muy feliz con todo lo que hizo por mí. Definitivamente la recomiendo. ¡Dios te bendiga, Dolly!',
    },
  },
  {
    id: 'iliander-mailero',
    rating: 5,
    author: 'Iliander Mailero',
    location: 'Kentucky',
    original: 'es',
    excerpt: {
      es: '“Compré y luego vendí mi casa con ella.”',
      en: '“I bought and later sold my home with her.”',
    },
    quote: {
      es: 'Tuve el placer de comprar y, tiempo después, vender mi casa en Kentucky con {name}. Mi esposa y yo tuvimos la mejor experiencia con ella. Recomiendo 100 % a Elite KY Homes y a su equipo.',
      en: 'I had the pleasure of buying and, some time later, selling my home in Kentucky with {name}. My wife and I had the best experience with her. I recommend Elite KY Homes and its team 100%.',
    },
  },
  {
    id: 'kay-moliner',
    rating: 5,
    author: 'Kay Moliner',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Les garantizo que no se van a arrepentir.”',
      en: '“I guarantee you won’t regret it.”',
    },
    quote: {
      es: 'Pocas veces, o más bien nunca, comparto mi experiencia con fines publicitarios. Sin embargo, este caso bien lo amerita. Por experiencia propia, les aseguro que {name} y Romi Torres tienen la capacidad de hacer el proceso de compra o venta de una propiedad mucho menos estresante de lo que ya es, gracias a su indiscutible ética profesional, su vasto conocimiento de bienes raíces y su notable calidad humana. Si están pensando en comprar o vender, les recomiendo que los contacten. Les garantizo que no se van a arrepentir.',
      en: 'I rarely, if ever, share my experience for promotional purposes. This case, however, truly deserves it. From my own experience, I can assure you that {name} and Romi Torres can make buying or selling a property far less stressful than it already is, thanks to their unquestionable professional ethics, their deep knowledge of real estate, and their remarkable warmth. If you are thinking about buying or selling, I recommend you contact them. I guarantee you won’t regret it.',
    },
  },
  {
    id: 'yenimar-puig',
    rating: 5,
    author: 'Yenimar Puig',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Todo el proceso no llegó ni a un mes.”',
      en: '“The whole process took less than a month.”',
    },
    quote: {
      es: 'Hace pocos días mi hermana hizo el cierre de la compra de su casa y me gustaría mucho reconocer el excelente trabajo de su realtor, {name}. Desde la primera cita demostró un vasto conocimiento en su campo. Muy agradable, sonriente y con mucha paciencia para responder cada una de nuestras preguntas y las dudas que surgían durante el proceso. Siempre disponible, con un trato muy familiar y respetuoso. Todo el proceso no llegó ni a un mes. Se la recomiendo con toda franqueza: hará una muy buena elección si decide comprar su casa con ella. Gracias, Dolly, por tu dedicación y empeño para que todo salga perfectamente bien.',
      en: 'A few days ago my sister closed on her new home, and I would really like to recognize the excellent work of her realtor, {name}. From the first meeting she showed deep knowledge of her field. Very pleasant, always smiling, and very patient answering every one of our questions and the doubts that came up along the way. Always available, with a warm, respectful, family-like manner. The whole process took less than a month. I sincerely recommend her: you will make a great choice if you decide to buy your home with her. Thank you, Dolly, for your dedication and effort to make everything go perfectly.',
    },
  },
  {
    id: 'yaneisy-lobaina',
    rating: 5,
    author: 'Yaneisy Lobaina',
    location: 'Miami, FL',
    original: 'es',
    excerpt: {
      es: '“Compré mi primera propiedad con ellos.”',
      en: '“I just bought my first property with them.”',
    },
    quote: {
      es: 'Dolly y todo su equipo son maravillosamente responsables y están preparados para ayudar a sus clientes en todo lo que necesiten. Acabo de comprar mi primera propiedad con ellos y quedé más que agradecida y satisfecha. Son los mejores. Bendiciones para todos ellos. Les queremos desde Miami.',
      en: 'Dolly and her whole team are wonderfully responsible and ready to help their clients with anything they need. I just bought my first property with them and I am more than grateful and satisfied. They are the best. Blessings to all of them. Love from Miami.',
    },
  },
  {
    id: 'anislandy',
    rating: 5,
    author: 'Anislandy',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Su conocimiento del mercado me dio gran confianza.”',
      en: '“Her market knowledge gave me real confidence.”',
    },
    quote: {
      es: '{name} se destaca por su excepcional profesionalismo, siempre brindando explicaciones claras y completas sobre cada paso del proceso inmobiliario. Su conocimiento del mercado es impresionante, lo que me dio una gran confianza y seguridad al tomar decisiones importantes. Recomiendo a Dolly y a su equipo a cualquiera que busque un experto comprometido con ofrecer la mejor experiencia posible.',
      en: '{name} stands out for her exceptional professionalism, always giving clear and complete explanations of every step of the real estate process. Her knowledge of the market is impressive, which gave me great confidence and peace of mind when making important decisions. I recommend Dolly and her team to anyone looking for a committed expert who wants to give you the best possible experience.',
    },
  },
  {
    id: 'jesu',
    rating: 5,
    author: 'Jesu',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Un proceso muy fluido y claro todo el tiempo.”',
      en: '“A smooth, clear process the whole way.”',
    },
    quote: {
      es: 'Los recomiendo al 100 %. El proceso de compra de nuestra primera propiedad fue muy fluido y claro todo el tiempo gracias a Dolly y a su equipo maravilloso, que estuvieron pendientes en todo momento, como Jorge, Anel y Dolly. Bendiciones y gracias.',
      en: 'I recommend them 100%. Buying our first property was smooth and clear the whole way thanks to Dolly and her wonderful team, who were on top of everything at all times, like Jorge, Anel, and Dolly. Blessings and thank you.',
    },
  },
  {
    id: 'arnaldo-calana-infante',
    rating: 5,
    author: 'Arnaldo Calaña Infante',
    location: 'FL',
    original: 'es',
    excerpt: {
      es: '“Me gusta la transparencia con que te explica todo.”',
      en: '“I like how transparently she explains everything.”',
    },
    quote: {
      es: '{name} tiene mucha experiencia en bienes raíces y me gusta la transparencia con que te explica todo. Muy profesional. La recomiendo para los primeros compradores, sobre todo para la comunidad latina.',
      en: '{name} has a lot of real estate experience, and I like how transparently she explains everything. Very professional. I recommend her for first-time buyers, especially in the Latino community.',
    },
  },
];
