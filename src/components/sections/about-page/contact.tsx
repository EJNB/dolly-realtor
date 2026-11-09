'use client';

import { Check, Mail, MoveUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { type ReactNode } from 'react';

import {
  FieldTick,
  LeadConsent,
  LeadLegalNote,
  LeadStatusBanner,
  LeadSubmitButton,
  leadLabelClass,
  Required,
  useLeadSubmit,
} from '@/components/elements/lead-form';
import SectionHeader from '@/components/elements/section-header';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { routePath } from '@/data/routes';
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const HELP_OPTIONS = [
  'buy',
  'sell',
  'mortgage',
  'luxury',
  'investment',
] as const;

const POINTS: UiKey[] = [
  'about.contact.point1',
  'about.contact.point2',
  'about.contact.point3',
];

// Verdict's "Contact" section for Dolly: lead form on the left, her real
// contact details on an animated gold card on the right.
function AboutContact({ lang }: { lang: Lang }) {
  return (
    <section
      id="contact"
      className="section-padding bg-card relative overflow-x-clip"
    >
      <div className="container">
        <SectionHeader
          badge={t(lang, 'about.contact.badge')}
          heading={
            <span className="text-dt-navy">
              {t(lang, 'about.contact.title')}
            </span>
          }
          description={
            <span className="text-dt-graphite">
              {t(lang, 'about.contact.description')}
            </span>
          }
          mark={
            <Mail
              aria-hidden
              className="text-dt-gold size-10"
              strokeWidth={1}
            />
          }
        />
      </div>

      <div className="container mt-12 md:mt-16 lg:mt-20">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
          <div className="border-dt-gold/30 rounded-xl border p-7 md:p-10">
            <ContactForm lang={lang} />
          </div>
          <ContactCard lang={lang} />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────  CONTACT CARD  ──────────────────── */

function ContactCard({ lang }: { lang: Lang }) {
  const { contact } = site;
  const rows: {
    label: string;
    value: string;
    href?: string;
    external?: boolean;
  }[] = [
    {
      label: t(lang, 'contact.realEstate'),
      value: contact.realEstatePhone.display,
      href: contact.realEstatePhone.href,
    },
    {
      label: t(lang, 'contact.mortgage'),
      value: contact.mortgagePhone.display,
      href: contact.mortgagePhone.href,
    },
    {
      label: t(lang, 'contact.email'),
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    ...contact.offices.map((office) => ({
      label: t(lang, `contact.office.${office.key}` as UiKey),
      value: `${office.street}, ${office.city}, ${office.state} ${office.zip}`,
      href: office.mapUrl,
      external: true,
    })),
    {
      label: t(lang, 'about.contact.hours'),
      value: t(lang, 'about.contact.hoursValue'),
    },
  ];

  return (
    <div className="gold-mesh text-dt-navy relative flex min-h-[30rem] flex-col justify-between overflow-hidden rounded-xl p-8 md:p-12">
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-[#fffdf8]/45 via-transparent to-transparent"
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-12%' }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="relative"
      >
        <Eyebrow className="text-dt-navy/80" tickClassName="bg-dt-navy/60">
          {t(lang, 'about.contact.card.eyebrow')}
        </Eyebrow>
        <h3 className="mt-6 text-4xl leading-[1.04] font-light tracking-tight md:text-5xl">
          {t(lang, 'about.contact.card.title')}
        </h3>
        <Button
          asChild
          size="lg"
          className="bg-navy-gradient text-dt-ivory mt-8 hover:brightness-125"
        >
          <a href={routePath('consultation', lang)}>
            {t(lang, 'cta.bookConsultation')}
            <MoveUpRight className="size-4" strokeWidth={1.5} />
          </a>
        </Button>
      </motion.div>

      <ul className="divide-dt-navy/15 border-dt-navy/15 relative mt-12 divide-y border-t">
        {rows.map((row) => (
          <li key={row.label}>
            <RowContent row={row} lang={lang} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function RowContent({
  row,
  lang,
}: {
  row: { label: string; value: string; href?: string; external?: boolean };
  lang: Lang;
}) {
  const inner = (
    <>
      <span className="text-dt-navy/70 shrink-0 font-mono text-[0.5625rem] tracking-[0.25em] uppercase">
        {row.label}
      </span>
      <span className="inline-flex items-center gap-2 text-sm tracking-tight sm:text-right">
        {row.value}
        {/* Always rendered so rows with and without links stay aligned. */}
        <MoveUpRight
          aria-hidden
          className={cn(
            'size-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-300',
            row.href
              ? 'group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
              : 'invisible',
          )}
        />
      </span>
    </>
  );
  const className =
    'group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6';

  if (!row.href) return <div className={className}>{inner}</div>;
  return (
    <a
      href={row.href}
      {...(row.external && { target: '_blank', rel: 'noreferrer' })}
      className={cn(className, 'outline-none focus-visible:underline')}
    >
      {inner}
      {row.external && (
        <span className="sr-only">({t(lang, 'a11y.opensInNewTab')})</span>
      )}
    </a>
  );
}

/* ────────────────────  FORM  ──────────────────── */

function ContactForm({ lang }: { lang: Lang }) {
  const { status, onSubmit, locked } = useLeadSubmit();

  return (
    <>
      <Eyebrow>{t(lang, 'about.contact.form.eyebrow')}</Eyebrow>
      <h3 className="text-dt-navy mt-4 text-2xl leading-tight font-light tracking-tight md:text-3xl">
        {t(lang, 'about.contact.form.title')}
      </h3>

      <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
        {POINTS.map((key) => (
          <li
            key={key}
            className="text-dt-graphite flex items-center gap-2 text-sm"
          >
            <span className="text-dt-navy grid size-4 shrink-0 place-items-center rounded-full bg-[image:var(--dt-gold-gradient)]">
              <Check aria-hidden className="size-2.5" strokeWidth={3} />
            </span>
            {t(lang, key)}
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} className="mt-8">
        <FormFields lang={lang} locked={locked} />
        <div className="mt-6 space-y-4">
          <LeadStatusBanner lang={lang} status={status} />
          <LeadSubmitButton lang={lang} status={status} />
          <LeadLegalNote lang={lang} />
        </div>
      </form>
    </>
  );
}

function FormFields({ lang, locked }: { lang: Lang; locked?: boolean }) {
  return (
    <fieldset
      disabled={locked}
      className="grid grid-cols-1 gap-6 transition-opacity disabled:opacity-60 sm:grid-cols-2"
    >
      <Field>
        <FieldLabel htmlFor="contact-name" className={leadLabelClass}>
          <FieldTick /> {t(lang, 'form.field.name')} <Required />
        </FieldLabel>
        <Input
          id="contact-name"
          name="name"
          autoComplete="name"
          placeholder={t(lang, 'form.field.namePlaceholder')}
          required
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-email" className={leadLabelClass}>
          <FieldTick /> {t(lang, 'form.field.email')} <Required />
        </FieldLabel>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t(lang, 'form.field.emailPlaceholder')}
          required
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-phone" className={leadLabelClass}>
          <FieldTick /> {t(lang, 'form.field.phone')}
        </FieldLabel>
        <Input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={t(lang, 'form.field.phonePlaceholder')}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-help" className={leadLabelClass}>
          <FieldTick /> {t(lang, 'form.field.help')} <Required />
        </FieldLabel>
        <Select name="help" required>
          <SelectTrigger id="contact-help" className="w-full">
            <SelectValue placeholder={t(lang, 'form.field.helpPlaceholder')} />
          </SelectTrigger>
          <SelectContent>
            {HELP_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {t(lang, `about.contact.help.${option}` as UiKey)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field className="sm:col-span-full">
        <FieldLabel htmlFor="contact-market" className={leadLabelClass}>
          <FieldTick /> {t(lang, 'form.field.market')}
        </FieldLabel>
        <Select name="market">
          <SelectTrigger id="contact-market" className="w-full">
            <SelectValue
              placeholder={t(lang, 'form.field.marketPlaceholder')}
            />
          </SelectTrigger>
          <SelectContent>
            {site.markets.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field className="sm:col-span-full">
        <FieldLabel htmlFor="contact-message" className={leadLabelClass}>
          <FieldTick /> {t(lang, 'form.field.message')} <Required />
        </FieldLabel>
        <Textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder={t(lang, 'form.field.messagePlaceholder')}
          required
          className="resize-none"
        />
      </Field>

      <LeadConsent lang={lang} className="sm:col-span-full" />
    </fieldset>
  );
}

/* ────────────────────  SHARED  ──────────────────── */

function Eyebrow({
  children,
  className,
  tickClassName,
}: {
  children: ReactNode;
  className?: string;
  tickClassName?: string;
}) {
  return (
    <span
      className={cn(
        'text-dt-gold-text flex items-center gap-2.5 font-mono text-[0.5625rem] tracking-[0.25em] uppercase',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn('bg-dt-gold block h-px w-5', tickClassName)}
      />
      {children}
    </span>
  );
}

export default AboutContact;
