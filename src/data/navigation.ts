// Main menu: Services, Mortgages, Resources and About open panels with link
// groups and a feature card; Luxury Collection is a direct link. Labels are i18n keys; hrefs come from
// `routes`, so slugs live in one place.
import type { LinkTarget, RouteKey } from '@/data/routes';
import { site } from '@/data/site';
import type { UiKey } from '@/i18n';

// Every pre-approval link goes to the online application.
const preApproval: LinkTarget = { url: site.licenses.mortgage.preApprovalUrl };
// Refinance has no page of its own: it opens the refinance group of the loan
// programs page. Reverse mortgages live on Torres & Co.'s own site.
const refinance: LinkTarget = { route: 'loanPrograms', hash: 'refinance' };
const reverseMortgage: LinkTarget = {
  url: site.licenses.mortgage.reverseMortgageUrl,
};

const youtubeUrl =
  site.social.find((profile) => profile.network === 'youtube')?.url ?? '';

export type MenuKey = 'services' | 'mortgage' | 'resources' | 'about';

export type NavLink = {
  label: UiKey;
  description?: UiKey;
  route: LinkTarget;
};

export type NavGroup = {
  title: UiKey;
  links: NavLink[];
  // Compact groups render as a dense list without descriptions.
  compact?: boolean;
};

export type NavFeature = {
  eyebrow: UiKey;
  title: UiKey;
  cta: UiKey;
  route: LinkTarget;
};

export type NavMenu = {
  kind: 'menu';
  key: MenuKey;
  label: UiKey;
  groups: NavGroup[];
  feature: NavFeature;
  // Optional "view all" link under the groups.
  viewAll?: { label: UiKey; route: RouteKey };
};

export type NavDirectLink = {
  kind: 'link';
  key: string;
  label: UiKey;
  route: RouteKey;
};

export type NavEntry = NavMenu | NavDirectLink;

export const navEntries: NavEntry[] = [
  {
    kind: 'menu',
    key: 'services',
    label: 'nav.menu.services',
    groups: [
      {
        title: 'nav.group.buy',
        links: [
          {
            label: 'nav.buyerGuide',
            description: 'nav.desc.buyerGuide',
            route: 'buyers',
          },
          {
            label: 'nav.firstHome',
            description: 'nav.desc.firstHome',
            route: 'firstHome',
          },
          {
            label: 'nav.newConstruction',
            description: 'nav.desc.newConstruction',
            route: 'newConstruction',
          },
          {
            label: 'nav.investment',
            description: 'nav.desc.investment',
            route: 'investment',
          },
          {
            label: 'nav.vipList',
            description: 'nav.desc.vipList',
            route: 'vipList',
          },
        ],
      },
      {
        title: 'nav.group.sell',
        links: [
          {
            label: 'nav.sellerGuide',
            description: 'nav.desc.sellerGuide',
            route: 'sellers',
          },
          {
            label: 'nav.homeValuation',
            description: 'nav.desc.homeValuation',
            route: 'homeValuation',
          },
        ],
      },
    ],
    viewAll: { label: 'nav.allServices', route: 'services' },
    feature: {
      eyebrow: 'nav.feature.services.eyebrow',
      title: 'nav.feature.services.title',
      cta: 'nav.feature.services.cta',
      route: 'vipList',
    },
  },
  {
    kind: 'menu',
    key: 'mortgage',
    label: 'nav.menu.mortgage',
    groups: [
      {
        title: 'nav.group.financing',
        links: [
          {
            label: 'nav.preApproval',
            description: 'nav.desc.preApproval',
            route: preApproval,
          },
          {
            label: 'nav.loanPrograms',
            description: 'nav.desc.loanPrograms',
            route: 'loanPrograms',
          },
          {
            label: 'nav.refinance',
            description: 'nav.desc.refinance',
            route: refinance,
          },
          {
            label: 'nav.reverseMortgage',
            description: 'nav.desc.reverseMortgage',
            route: reverseMortgage,
          },
          {
            label: 'nav.calculators',
            description: 'nav.desc.calculators',
            route: 'calculators',
          },
        ],
      },
    ],
    feature: {
      eyebrow: 'nav.feature.mortgage.eyebrow',
      title: 'nav.feature.mortgage.title',
      cta: 'nav.feature.mortgage.cta',
      route: preApproval,
    },
  },
  {
    kind: 'link',
    key: 'luxury',
    label: 'nav.menu.luxury',
    route: 'luxury',
  },
  {
    kind: 'menu',
    key: 'resources',
    label: 'nav.menu.resources',
    groups: [
      {
        title: 'nav.group.resources',
        links: [
          {
            label: 'nav.res.firstHome',
            description: 'nav.desc.res.firstHome',
            route: 'firstHome',
          },
          {
            label: 'nav.res.newConstruction',
            description: 'nav.desc.res.newConstruction',
            route: 'newConstruction',
          },
          {
            label: 'nav.res.investment',
            description: 'nav.desc.res.investment',
            route: 'investmentResources',
          },
          {
            label: 'nav.videos',
            description: 'nav.desc.videos',
            route: 'videos',
          },
        ],
      },
    ],
    feature: {
      eyebrow: 'nav.feature.resources.eyebrow',
      title: 'nav.feature.resources.title',
      cta: 'nav.feature.resources.cta',
      route: { url: youtubeUrl },
    },
  },
  {
    kind: 'menu',
    key: 'about',
    label: 'nav.menu.about',
    groups: [
      {
        title: 'nav.group.about',
        links: [
          {
            label: 'nav.meetDolly',
            description: 'nav.desc.meetDolly',
            route: 'about',
          },
          {
            label: 'nav.clients',
            description: 'nav.desc.clients',
            route: 'clients',
          },
          {
            label: 'nav.events',
            description: 'nav.desc.events',
            route: 'events',
          },
          {
            label: 'nav.contact',
            description: 'nav.desc.contact',
            route: 'contact',
          },
        ],
      },
    ],
    feature: {
      eyebrow: 'nav.feature.about.eyebrow',
      title: 'nav.feature.about.title',
      cta: 'nav.feature.about.cta',
      route: 'about',
    },
  },
];
