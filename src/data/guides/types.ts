// Shape of the buying and selling guides (one object per language).
import type { LinkTarget } from '@/data/routes';

export type GuideStep = {
  title: string;
  body: string;
  items?: string[];
  note?: string;
};

export type GuidePhase = {
  title: string;
  summary: string;
  steps: GuideStep[];
};

export type GuideCta = {
  label: string;
  target: LinkTarget;
  // Section anchor on an internal target page.
  hash?: string;
};

export type Guide = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string; formCta: string };
  form: { eyebrow: string; title: string; intro: string; points: string[] };
  process: { eyebrow: string; title: string; intro: string };
  phases: GuidePhase[];
  costs: {
    title: string;
    intro: string;
    items: { label: string; detail: string }[];
    cta?: GuideCta;
  };
  feature: { title: string; body: string; items?: string[]; cta: GuideCta };
  tips: { title: string; items: string[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  why: { eyebrow: string; title: string; body: string; items: string[] };
  closing: { title: string; body: string };
};
