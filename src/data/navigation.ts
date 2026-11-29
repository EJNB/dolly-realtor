// Main menu: four panels with link groups and a feature card, plus Luxury
// Collection as a direct link. Labels are i18n keys; hrefs come from
// `routes`, so slugs live in one place.
import type { RouteKey } from '@/data/routes';
import type { UiKey } from '@/i18n';

export type MenuKey = 'buy' | 'sell' | 'mortgage' | 'about';

export type NavLink = {
  label: UiKey;
  description?: UiKey;
  route: RouteKey;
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
  route: RouteKey;
};

export type NavMenu = {
  kind: 'menu';
  key: MenuKey;
  label: UiKey;
  groups: NavGroup[];
  feature: NavFeature;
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
    key: 'buy',
    label: 'nav.menu.buy',
    groups: [
      {
        title: 'nav.buy',
        links: [
          {
            label: 'nav.buyers',
            description: 'nav.desc.buyers',
            route: 'buyers',
          },
          {
            label: 'nav.vipList',
            description: 'nav.desc.vipList',
            route: 'vipList',
          },
          {
            label: 'nav.firstHome',
            description: 'nav.desc.firstHome',
            route: 'firstHome',
          },
          {
            label: 'nav.investment',
            description: 'nav.desc.investment',
            route: 'investment',
          },
        ],
      },
    ],
    feature: {
      eyebrow: 'nav.feature.buy.eyebrow',
      title: 'nav.feature.buy.title',
      cta: 'nav.feature.buy.cta',
      route: 'vipList',
    },
  },
  {
    kind: 'menu',
    key: 'sell',
    label: 'nav.menu.sell',
    groups: [
      {
        title: 'nav.sell',
        links: [
          {
            label: 'nav.sellers',
            description: 'nav.desc.sellers',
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
    feature: {
      eyebrow: 'nav.feature.sell.eyebrow',
      title: 'nav.feature.sell.title',
      cta: 'nav.feature.sell.cta',
      route: 'homeValuation',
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
            route: 'preApproval',
          },
          {
            label: 'nav.loanPrograms',
            description: 'nav.desc.loanPrograms',
            route: 'loanPrograms',
          },
          {
            label: 'nav.refinance',
            description: 'nav.desc.refinance',
            route: 'refinance',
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
      route: 'preApproval',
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
      {
        title: 'nav.group.learn',
        compact: true,
        links: [
          { label: 'nav.blog', route: 'blog' },
          { label: 'nav.videos', route: 'videos' },
          { label: 'nav.guides', route: 'guides' },
          { label: 'nav.faq', route: 'faq' },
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
