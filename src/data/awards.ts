// Dolly's awards and honors, newest first. Logos live in src/assets/awards/
// (SEO file names). Sources: the "Dolly Awards" folder and CLAUDE.md.
import type { ImageMetadata } from 'astro';

import type { Lang } from '@/i18n';
import airep2023 from '@/assets/awards/dolly-torres-10-best-real-estate-agent-client-satisfaction-airep-2023.webp';
import airep2024 from '@/assets/awards/dolly-torres-10-best-real-estate-agent-client-satisfaction-airep-2024.webp';
import peopleToKnow2026 from '@/assets/awards/dolly-torres-20-people-to-know-in-real-estate-louisville-business-first-2026.webp';
import bestOfTheBest2025 from '@/assets/awards/dolly-torres-best-of-the-best-top-10-real-estate-agent-2025.webp';
import airep2022 from '@/assets/awards/dolly-torres-10-best-real-estate-agent-client-satisfaction-airep-2022.jpg';
import peopleToKnow2022 from '@/assets/awards/dolly-torres-20-people-to-know-in-real-estate-louisville-business-first-2022.jpg';
import bestOfTheBest2020 from '@/assets/awards/dolly-torres-best-of-the-best-top-10-real-estate-agent-2020.jpg';
import bestOfTheBest2022 from '@/assets/awards/dolly-torres-best-of-the-best-top-10-real-estate-agent-2022.jpg';
import marquis2021 from '@/assets/awards/dolly-torres-marquis-whos-who-2021.webp';
import realProducers2020 from '@/assets/awards/dolly-torres-real-producers-top-producer-2020.png';
import americanDream from '@/assets/awards/dolly-torres-the-american-dream-tv-show-louisville-guest-expert.webp';
import todaysWoman from '@/assets/awards/dolly-torres-todays-woman-magazine-louisville-award.png';
import tops2021 from '@/assets/awards/dolly-torres-tops-louisville-rockstar-real-estate-agent-2021.png';
import youngLeaders2019 from '@/assets/awards/dolly-torres-young-leaders-awards-louisville-business-first-ypal-2019.jpg';

export type AwardEntry = {
  id: string;
  title: Record<Lang, string>;
  // Omitted when the awarding organization is not confirmed yet.
  org?: string;
  year: number;
  // Missing when there is no logo yet; the section shows a placeholder.
  logo?: ImageMetadata;
};

export const awards: AwardEntry[] = [
  {
    // TODO: confirm the organization with Dolly (the 2022 list was Louisville
    // Business First; the 2026 badge does not name it).
    id: 'people-to-know-2026',
    title: {
      es: '20 People to Know in Real Estate',
      en: '20 People to Know in Real Estate',
    },
    org: 'Louisville Business First',
    year: 2026,
    logo: peopleToKnow2026,
  },
  {
    id: 'best-of-the-best-2025',
    title: {
      es: 'Top 10 Real Estate Agents',
      en: 'Top 10 Real Estate Agents',
    },
    org: 'Best of the Best Real Estate Agents',
    year: 2025,
    logo: bestOfTheBest2025,
  },
  {
    id: 'airep-10-best-2024',
    title: {
      es: '10 Best Real Estate Agent: satisfacción del cliente',
      en: '10 Best Real Estate Agent: Client Satisfaction',
    },
    org: 'American Institute of Real Estate Professionals',
    year: 2024,
    logo: airep2024,
  },
  {
    id: 'airep-10-best-2023',
    title: {
      es: '10 Best Real Estate Agent: satisfacción del cliente',
      en: '10 Best Real Estate Agent: Client Satisfaction',
    },
    org: 'American Institute of Real Estate Professionals',
    year: 2023,
    logo: airep2023,
  },
  {
    // TODO: confirm with Dolly (badge found in her folder, not in the original list).
    id: 'airep-10-best-2022',
    title: {
      es: '10 Best Real Estate Agent: satisfacción del cliente',
      en: '10 Best Real Estate Agent: Client Satisfaction',
    },
    org: 'American Institute of Real Estate Professionals',
    year: 2022,
    logo: airep2022,
  },
  {
    // TODO: confirm with Dolly (badge found in her folder, not in the original list).
    id: 'best-of-the-best-2022',
    title: {
      es: 'Top 10 Real Estate Agents',
      en: 'Top 10 Real Estate Agents',
    },
    org: 'Best of the Best Real Estate Agents',
    year: 2022,
    logo: bestOfTheBest2022,
  },
  {
    id: 'people-to-know-2022',
    title: {
      es: '20 People to Know in Real Estate',
      en: '20 People to Know in Real Estate',
    },
    org: 'Louisville Business First',
    year: 2022,
    logo: peopleToKnow2022,
  },
  {
    id: 'marquis-2021',
    title: { es: "Marquis Who's Who", en: "Marquis Who's Who" },
    org: "Marquis Who's Who",
    year: 2021,
    logo: marquis2021,
  },
  {
    id: 'an-inspiration-2021',
    title: {
      es: '"An Inspiration", edición Derby',
      en: '"An Inspiration", Derby Issue',
    },
    org: "Today's Woman",
    year: 2021,
    logo: todaysWoman,
  },
  {
    id: 'tops-rockstar-2021',
    title: {
      es: 'Rockstar Real Estate Agent',
      en: 'Rockstar Real Estate Agent',
    },
    org: 'TOPS Louisville',
    year: 2021,
    logo: tops2021,
  },
  {
    // TODO: confirm with Dolly (badge found in her folder, not in the original list).
    id: 'best-of-the-best-2020',
    title: {
      es: 'Top 10 Real Estate Agents',
      en: 'Top 10 Real Estate Agents',
    },
    org: 'Best of the Best Real Estate Agents',
    year: 2020,
    logo: bestOfTheBest2020,
  },
  {
    id: 'real-producers-2020',
    title: { es: 'Top Producer', en: 'Top Producer' },
    org: 'Real Producers',
    year: 2020,
    logo: realProducers2020,
  },
  {
    id: 'young-leaders-2019',
    title: {
      es: '20 jóvenes líderes de Louisville',
      en: "Louisville's 20 Young Leaders",
    },
    org: 'Louisville Business First & YPAL',
    year: 2019,
    logo: youngLeaders2019,
  },
  {
    id: 'way-to-go-woman-2019',
    title: { es: 'Way to Go Woman', en: 'Way to Go Woman' },
    org: "Today's Woman",
    year: 2019,
    logo: todaysWoman,
  },
  {
    // TODO: confirm the year with Dolly.
    id: 'american-dream-2018',
    title: {
      es: 'Experta invitada en el programa',
      en: 'Guest expert on the TV show',
    },
    org: 'The American Dream, Louisville',
    year: 2018,
    logo: americanDream,
  },
  {
    // TODO: confirm the year with Dolly and get a logo.
    id: 'influential-hispanics-2018',
    title: {
      es: '100 hispanos más influyentes de Kentucky',
      en: '100 Most Influential Hispanics in Kentucky',
    },
    year: 2018,
  },
];
