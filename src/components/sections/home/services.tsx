'use client';

import { MoveUpRight, Plus } from 'lucide-react';
import { useState } from 'react';

import ResponsivePicture from '@/components/elements/responsive-picture';
import SectionHeader from '@/components/elements/section-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { routePath, type RouteKey } from '@/data/routes';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

const SERVICE_KEYS = [
  'buy',
  'sell',
  'valuation',
  'mortgage',
  'luxury',
] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

const ROUTES: Record<ServiceKey, RouteKey> = {
  buy: 'buyers',
  sell: 'sellers',
  valuation: 'homeValuation',
  mortgage: 'loanPrograms',
  luxury: 'luxury',
};

type Service = {
  key: ServiceKey;
  roman: string;
  title: string;
  summary: string;
  href: string;
  photo: ResponsivePhoto;
};

const EASE_LAYOUT = 'cubic-bezier(0, 0, 0.2, 1)';

// Verdict's expanding "volumes" with Dolly's five services: ivory spines and a
// photo for the open one, with navy only as a soft fade under its text.
function HomeServices({
  lang,
  photos,
}: {
  lang: Lang;
  photos: Record<ServiceKey, ResponsivePhoto>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const services: Service[] = SERVICE_KEYS.map((key, i) => ({
    key,
    roman: ROMAN[i],
    title: t(lang, `home.services.${key}.title` as UiKey),
    summary: t(lang, `home.services.${key}.summary` as UiKey)
      .replace('{mortgage}', site.licenses.mortgage.company)
      .replace('{nmls}', site.licenses.mortgage.companyNmls),
    href: routePath(ROUTES[key], lang),
    photo: photos[key],
  }));

  const shownIndex = hoverIndex ?? activeIndex;
  const gridTemplate = services
    .map((_, i) => (i === shownIndex ? '3fr' : '1fr'))
    .join(' ');

  return (
    <section id="services" className="section-padding bg-ivory-fade">
      <div className="container">
        <SectionHeader
          badge={t(lang, 'home.services.badge')}
          heading={
            <span className="text-dt-navy">
              {t(lang, 'home.services.titleLead')}{' '}
              <span className="relative isolate inline-block">
                <span
                  aria-hidden
                  className="bg-dt-gold/30 absolute inset-x-0 bottom-[0.05em] -z-10 h-[0.4em]"
                />
                {t(lang, 'home.services.titleAccent')}
              </span>{' '}
              {t(lang, 'home.services.titleTail')}
            </span>
          }
          description={
            <span className="text-dt-graphite">
              {t(lang, 'home.services.description')}
            </span>
          }
          mark={
            <Plus
              aria-hidden
              className="text-dt-gold size-10"
              strokeWidth={1}
            />
          }
        />

        <div className="bg-dt-silver/50 border-dt-silver/60 mt-12 hidden overflow-hidden rounded-xl border md:mt-16 md:block lg:mt-20">
          <ul
            role="tablist"
            aria-label={t(lang, 'home.services.listLabel')}
            className="relative grid h-[28rem] gap-[3px] motion-safe:transition-[grid-template-columns] motion-safe:duration-500 md:h-[36rem]"
            style={{
              gridTemplateColumns: gridTemplate,
              transitionTimingFunction: EASE_LAYOUT,
            }}
            onMouseLeave={() => setHoverIndex(null)}
          >
            {services.map((s, i) => {
              const isActive = i === activeIndex;
              const isShown = i === shownIndex;
              return (
                <li
                  key={s.key}
                  className="relative h-full min-w-0 overflow-hidden"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${s.roman}: ${s.title}`}
                    onClick={() => setActiveIndex(i)}
                    onMouseEnter={() => setHoverIndex(i)}
                    onFocus={() => setHoverIndex(i)}
                    onBlur={() => setHoverIndex(null)}
                    className="focus-visible:ring-dt-gold/60 relative block size-full text-left focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'bg-ivory-gradient absolute inset-0 z-10 transition-opacity duration-300 ease-out',
                        isShown
                          ? 'pointer-events-none opacity-0'
                          : 'opacity-100',
                      )}
                    >
                      <span className="bg-dt-gold/40 absolute inset-x-2 top-10 h-px" />
                      <span className="bg-dt-gold/40 absolute inset-x-2 top-12 h-px" />
                      <span className="bg-dt-gold/40 absolute inset-x-2 bottom-10 h-px" />
                      <span className="bg-dt-gold/40 absolute inset-x-2 bottom-12 h-px" />

                      <span className="text-dt-gold-text absolute top-16 left-1/2 -translate-x-1/2 text-xl font-light tracking-widest md:text-2xl">
                        {s.roman}
                      </span>

                      <span className="text-dt-navy absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 text-sm font-light tracking-[0.25em] whitespace-nowrap uppercase [writing-mode:vertical-rl] md:text-base">
                        {s.title}
                      </span>

                      <span className="text-dt-graphite/70 absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-[0.625rem] tracking-widest whitespace-nowrap">
                        TD &middot; {String(i + 1).padStart(2, '0')}
                      </span>
                    </span>

                    <span aria-hidden={!isShown} className="absolute inset-0">
                      <ResponsivePicture
                        photo={s.photo}
                        sizes="(min-width: 768px) 60vw, 100vw"
                        decorative
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent_60%)] backdrop-blur-md"
                      />
                      <span
                        aria-hidden
                        className="from-dt-navy/70 via-dt-navy/35 absolute inset-0 bg-linear-to-t via-18% to-transparent to-38%"
                      />
                      <span
                        aria-hidden
                        className="from-dt-navy/35 absolute inset-0 bg-linear-to-t to-transparent to-55%"
                      />
                      <span className="absolute inset-x-0 bottom-0 overflow-hidden">
                        <span
                          className={cn(
                            'block space-y-2 p-6 transition-transform duration-500 ease-out',
                            isShown
                              ? 'translate-y-0'
                              : 'motion-safe:translate-y-full',
                          )}
                        >
                          <span
                            className={cn(
                              'text-dt-gold block font-mono text-[0.625rem] tracking-widest uppercase transition-[opacity,transform] duration-500 ease-out',
                              isShown
                                ? 'translate-y-0 opacity-100 delay-100'
                                : 'opacity-0 motion-safe:translate-y-6',
                            )}
                          >
                            {isActive
                              ? `${t(lang, 'home.services.selected')} · `
                              : ''}
                            {s.roman}
                          </span>
                          <span
                            className={cn(
                              'block text-xl leading-tight font-light tracking-tight text-white transition-[opacity,transform] duration-500 ease-out md:text-3xl',
                              isShown
                                ? 'translate-y-0 opacity-100'
                                : 'opacity-0 motion-safe:translate-y-8',
                            )}
                          >
                            {s.title}
                          </span>
                          <span
                            className={cn(
                              'text-dt-silver-bright/85 block max-w-md text-xs leading-snug transition-[opacity,transform] duration-500 ease-out md:text-sm',
                              isShown
                                ? 'translate-y-0 opacity-100 delay-200'
                                : 'opacity-0 motion-safe:translate-y-8',
                            )}
                          >
                            {s.summary}
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>

                  {isShown && (
                    <ServiceLink
                      lang={lang}
                      service={s}
                      className="top-5 right-5"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden
            className="from-dt-gold/40 via-dt-gold/10 relative mt-1 h-2 bg-linear-to-b to-transparent"
          />
        </div>

        <div className="bg-card border-dt-silver/60 text-dt-navy mt-12 overflow-hidden rounded-xl border md:hidden">
          <ServicesAccordion
            lang={lang}
            services={services}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>

        <p className="text-dt-graphite mt-12 hidden max-w-md font-mono text-[0.625rem] tracking-widest uppercase md:block">
          &mdash; {t(lang, 'home.services.hint')}
        </p>
        <p className="text-dt-graphite mt-8 max-w-md font-mono text-[0.625rem] tracking-widest uppercase md:hidden">
          &mdash; {t(lang, 'home.services.hintMobile')}
        </p>
      </div>
    </section>
  );
}

function ServiceLink({
  lang,
  service,
  className,
}: {
  lang: Lang;
  service: Service;
  className?: string;
}) {
  return (
    <a
      href={service.href}
      aria-label={t(lang, 'home.services.more').replace(
        '{service}',
        service.title,
      )}
      className={cn(
        'group/cta text-dt-navy focus-visible:ring-dt-gold/60 absolute z-10 grid size-10 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)] shadow-md transition-[filter] hover:brightness-105 focus-visible:ring-2 focus-visible:outline-none',
        className,
      )}
    >
      <MoveUpRight
        className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
        strokeWidth={1.5}
      />
    </a>
  );
}

function ServicesAccordion({
  lang,
  services,
  activeIndex,
  onSelect,
}: {
  lang: Lang;
  services: Service[];
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  return (
    <Accordion
      type="single"
      value={services[activeIndex]?.key ?? services[0].key}
      onValueChange={(v) => {
        if (!v) return;
        const i = services.findIndex((s) => s.key === v);
        if (i >= 0) onSelect(i);
      }}
      className="rounded-none border-0"
    >
      {services.map((s) => (
        <AccordionItem
          key={s.key}
          value={s.key}
          className="border-dt-silver/50"
        >
          <AccordionTrigger className="items-center gap-4 px-5 py-5 text-base font-light tracking-tight hover:no-underline">
            <span className="text-dt-gold-text inline-block min-w-[1.75rem] shrink-0 font-mono text-xs tracking-widest">
              {s.roman}
            </span>
            <span className="text-dt-navy flex-1 text-left">{s.title}</span>
          </AccordionTrigger>
          <AccordionContent className="px-0 pb-0">
            <div className="relative aspect-[16/10] w-full">
              <ResponsivePicture photo={s.photo} sizes="100vw" decorative />
              <ServiceLink lang={lang} service={s} className="top-4 right-4" />
            </div>
            <div className="space-y-3 p-5">
              <span className="text-dt-gold-text block font-mono text-[0.625rem] tracking-widest uppercase">
                {t(lang, 'home.services.selected')} &middot; {s.roman}
              </span>
              <p className="text-dt-graphite text-sm leading-relaxed">
                {s.summary}
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export default HomeServices;
