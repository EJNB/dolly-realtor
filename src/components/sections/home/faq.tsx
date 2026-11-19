'use client';

import { CircleHelp, MoveUpRight } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const FAQ_COUNT = 6;

/** Questions and answers with Dolly's data filled in; also feeds the FAQPage JSON-LD. */
export function homeFaqs(lang: Lang): { q: string; a: string }[] {
  const { mortgage } = site.licenses;
  return Array.from({ length: FAQ_COUNT }, (_, i) => ({
    q: t(lang, `home.faq.q${i + 1}` as UiKey),
    a: t(lang, `home.faq.a${i + 1}` as UiKey)
      .replace('{mortgage}', mortgage.company)
      .replace('{companyNmls}', mortgage.companyNmls)
      .replace(
        '{states}',
        new Intl.ListFormat(lang, { type: 'conjunction' }).format(
          mortgage.states,
        ),
      ),
  }));
}

// Verdict's FAQ: sticky intro on the left, stacked accordion on the right.
function HomeFaq({ lang }: { lang: Lang }) {
  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className="section-padding bg-ivory-fade">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="relative lg:sticky lg:top-28 lg:self-start"
            >
              <div className="flex items-start justify-between gap-4">
                <Badge variant="outline" size="lg">
                  <span className="bg-dt-gold size-1 rounded-full" />
                  {t(lang, 'home.faq.badge')}
                  <span className="bg-dt-gold size-1 rounded-full" />
                </Badge>
                <CircleHelp
                  aria-hidden
                  className="text-dt-gold size-6"
                  strokeWidth={1}
                />
              </div>

              <h2 className="text-dt-navy mt-8 text-3xl leading-[1.05] font-light tracking-tight md:text-4xl lg:text-5xl">
                {t(lang, 'home.faq.title')}
              </h2>
              <p className="text-dt-graphite mt-6 max-w-md text-base">
                {t(lang, 'home.faq.description')}
              </p>

              <div className="border-dt-gold/30 mt-10 border-t pt-6">
                <p className="text-dt-graphite text-sm">
                  {t(lang, 'home.faq.bridgeLead')}
                </p>
                <a
                  href="#contact"
                  className="group/bridge text-dt-navy mt-1.5 inline-flex items-center gap-2 text-sm tracking-tight"
                >
                  <span className="group-hover/bridge:border-dt-navy border-b border-transparent transition-colors">
                    {t(lang, 'home.faq.bridgeCta')}
                  </span>
                  <MoveUpRight className="text-dt-gold-text size-3.5 transition-transform group-hover/bridge:translate-x-0.5 group-hover/bridge:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>

            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              variant="stacked"
            >
              {homeFaqs(lang).map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="ring-dt-gold/20 !bg-white ring-1"
                >
                  <AccordionTrigger className="text-dt-navy">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-dt-graphite">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default HomeFaq;
