// Client reviews, copied from the testimonials on the current dolly.realtor
// home (the first three, used by the Home wall) and elitekyhomes.com.
// On the old site the quotes used another surname: {name} keeps them on site.name.
// Each quote keeps its original language; the other one is our translation.
// TODO: confirm with Dolly before launch and add her Google and Zillow reviews.
import type { Lang } from '@/i18n';

export type Testimonial = {
  id: string;
  author: string;
  location?: string;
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
];
