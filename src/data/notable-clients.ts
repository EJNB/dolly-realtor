// Well-known clients photographed with Dolly, migrated from the old
// dolly.realtor/clientes/ gallery. One photo was left out because the shirt
// in it shows the old surname.
// TODO: confirm with Dolly that every client still agrees to appear.
import type { ImageMetadata } from 'astro';

import type { Lang } from '@/i18n';
import alexOtaola from '@/assets/clients/dolly-torres-with-alex-otaola.jpg';
import alexisMolina from '@/assets/clients/dolly-torres-with-alexis-molina.jpg';
import carlosOtero from '@/assets/clients/dolly-torres-with-carlos-otero.jpg';
import carlucho from '@/assets/clients/dolly-torres-with-carlucho.png';
import cimafunk from '@/assets/clients/dolly-torres-with-cimafunk.jpg';
import darwinAmaury from '@/assets/clients/dolly-torres-with-darwin-and-amaury-designs.jpg';
import darwin from '@/assets/clients/dolly-torres-with-darwin.jpg';
import donFrancisco from '@/assets/clients/dolly-torres-with-don-francisco.png';
import laMadrina from '@/assets/clients/dolly-torres-with-la-madrina.jpg';
import marioPenton from '@/assets/clients/dolly-torres-with-mario-penton.jpg';
import mattBevin from '@/assets/clients/dolly-torres-with-matt-bevin.jpg';
import robertico from '@/assets/clients/dolly-torres-with-robertico.png';
import ultrak from '@/assets/clients/dolly-torres-with-ultrak.png';

type Role =
  | 'artist'
  | 'influencer'
  | 'journalist'
  | 'formerGovernor'
  | 'client';

export type NotableClient = {
  name: string;
  role: Role;
  photo: ImageMetadata;
  // CSS object-position that keeps faces inside a cropped tile (used by the
  // Luxury Collection page; the /clientes/ masonry shows whole photos).
  position?: string;
};

export const roleLabels: Record<Role, Record<Lang, string>> = {
  artist: { es: 'Artista', en: 'Artist' },
  influencer: { es: 'Influencer', en: 'Influencer' },
  journalist: { es: 'Periodista', en: 'Journalist' },
  formerGovernor: {
    es: 'Exgobernador de Kentucky',
    en: 'Former Governor of Kentucky',
  },
  client: { es: 'Cliente', en: 'Client' },
};

// Order of the masonry gallery on /clientes/. It fills column by column; on
// desktop (4 columns) each run of photos below adds up to about the same
// height, so the columns end level: tall portraits mixed with 4:3 photos.
export const notableClients: NotableClient[] = [
  {
    name: 'Don Francisco',
    role: 'artist',
    photo: donFrancisco,
    position: '50% 28%',
  },
  {
    name: 'Alex Otaola',
    role: 'influencer',
    photo: alexOtaola,
    position: '50% 30%',
  },
  { name: 'Cimafunk', role: 'artist', photo: cimafunk, position: '50% 35%' },
  {
    name: 'Matt Bevin',
    role: 'formerGovernor',
    photo: mattBevin,
    position: '50% 25%',
  },
  { name: 'Carlucho', role: 'artist', photo: carlucho, position: '50% 35%' },
  {
    name: 'Mario Pentón',
    role: 'journalist',
    photo: marioPenton,
    position: '50% 40%',
  },
  { name: 'Robertico', role: 'artist', photo: robertico, position: '50% 30%' },
  {
    name: 'Alexis Molina',
    role: 'client',
    photo: alexisMolina,
    position: '30% 40%',
  },
  {
    name: 'Carlos Otero',
    role: 'artist',
    photo: carlosOtero,
    position: '50% 22%',
  },
  {
    name: 'La Madrina',
    role: 'influencer',
    photo: laMadrina,
    position: '50% 40%',
  },
  { name: 'Darwin', role: 'influencer', photo: darwin, position: '50% 35%' },
  { name: 'Ultrak', role: 'influencer', photo: ultrak, position: '50% 32%' },
  {
    name: 'Darwin & Amaury Designs',
    role: 'influencer',
    photo: darwinAmaury,
    position: '50% 40%',
  },
];
