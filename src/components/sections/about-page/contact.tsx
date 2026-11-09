'use client';

import {
  AlertCircle,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  MoveUpRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { type FormEvent, type ReactNode, useCallback, useState } from 'react';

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
import { getLocalizedPath, t, type Lang, type UiKey } from '@/i18n';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type Status = 'idle' | 'submitting' | 'success' | 'error';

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
  const [status, setStatus] = useState<Status>('idle');

  // TODO: post to the CRM form (link.crmvo.com) once we have its form ID.
  // Until then this only simulates a submission, so nothing is sent.
  const onSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    window.setTimeout(() => setStatus('success'), 1200);
  }, []);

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
        <FormFields
          lang={lang}
          locked={status === 'submitting' || status === 'success'}
        />
        <div className="mt-6 space-y-4">
          {status === 'success' && (
            <Banner tone="success">{t(lang, 'about.contact.success')}</Banner>
          )}
          {status === 'error' && (
            <Banner tone="error">
              {t(lang, 'about.contact.error').replace(
                '{email}',
                site.contact.email,
              )}
            </Banner>
          )}
          <SubmitButton lang={lang} status={status} />
          <LegalNote lang={lang} />
        </div>
      </form>
    </>
  );
}

// Legal pages only exist in English for now.
// TODO(es): link the Spanish versions once they are published.
function LegalNote({ lang }: { lang: Lang }) {
  return (
    <p className="text-dt-graphite text-xs leading-relaxed">
      {t(lang, 'about.contact.privacyNote')}{' '}
      <a
        href={getLocalizedPath('/legal/privacy-policy/', 'en')}
        className="text-dt-navy decoration-dt-gold underline underline-offset-4"
      >
        {t(lang, 'about.contact.privacyPolicy')}
      </a>
      {' · '}
      <a
        href={getLocalizedPath('/legal/sms-terms/', 'en')}
        className="text-dt-navy decoration-dt-gold underline underline-offset-4"
      >
        {t(lang, 'about.contact.smsTerms')}
      </a>
    </p>
  );
}

function Banner({
  tone,
  children,
}: {
  tone: 'success' | 'error';
  children: ReactNode;
}) {
  const success = tone === 'success';
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className={cn(
        'flex items-start gap-3 rounded-md border p-4 text-sm',
        success
          ? 'border-dt-gold/40 bg-dt-ivory text-dt-navy'
          : 'border-destructive/30 bg-destructive/10 text-destructive',
      )}
    >
      {success ? (
        <CheckCircle2 className="text-dt-gold-text mt-0.5 size-4 shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
      )}
      <span>{children}</span>
    </motion.div>
  );
}

function SubmitButton({ lang, status }: { lang: Lang; status: Status }) {
  const busy = status === 'submitting';
  const locked = busy || status === 'success';
  return (
    <Button
      type="submit"
      size="lg"
      disabled={locked}
      className="text-dt-navy bg-[image:var(--dt-gold-gradient)] hover:brightness-105"
    >
      {busy ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          {t(lang, 'about.contact.sending')}
        </>
      ) : (
        <>
          {t(lang, 'about.contact.submit')}
          <MoveUpRight />
        </>
      )}
    </Button>
  );
}

const labelClass =
  'gap-2 text-[0.5625rem] tracking-[0.25em] text-dt-navy/75 uppercase';

function FormFields({ lang, locked }: { lang: Lang; locked?: boolean }) {
  return (
    <fieldset
      disabled={locked}
      className="grid grid-cols-1 gap-6 transition-opacity disabled:opacity-60 sm:grid-cols-2"
    >
      <Field>
        <FieldLabel htmlFor="contact-name" className={labelClass}>
          <FieldTick /> {t(lang, 'about.contact.field.name')} <Required />
        </FieldLabel>
        <Input
          id="contact-name"
          name="name"
          autoComplete="name"
          placeholder={t(lang, 'about.contact.field.namePlaceholder')}
          required
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-email" className={labelClass}>
          <FieldTick /> {t(lang, 'about.contact.field.email')} <Required />
        </FieldLabel>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t(lang, 'about.contact.field.emailPlaceholder')}
          required
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-phone" className={labelClass}>
          <FieldTick /> {t(lang, 'about.contact.field.phone')}
        </FieldLabel>
        <Input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={t(lang, 'about.contact.field.phonePlaceholder')}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-help" className={labelClass}>
          <FieldTick /> {t(lang, 'about.contact.field.help')} <Required />
        </FieldLabel>
        <Select name="help" required>
          <SelectTrigger id="contact-help" className="w-full">
            <SelectValue
              placeholder={t(lang, 'about.contact.field.helpPlaceholder')}
            />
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
        <FieldLabel htmlFor="contact-market" className={labelClass}>
          <FieldTick /> {t(lang, 'about.contact.field.market')}
        </FieldLabel>
        <Select name="market">
          <SelectTrigger id="contact-market" className="w-full">
            <SelectValue
              placeholder={t(lang, 'about.contact.field.marketPlaceholder')}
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
        <FieldLabel htmlFor="contact-message" className={labelClass}>
          <FieldTick /> {t(lang, 'about.contact.field.message')} <Required />
        </FieldLabel>
        <Textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder={t(lang, 'about.contact.field.messagePlaceholder')}
          required
          className="resize-none"
        />
      </Field>

      {/* TCPA: optional and unchecked by default; consent is never required. */}
      <label className="text-dt-graphite flex items-start gap-3 text-xs leading-relaxed sm:col-span-full">
        <input
          type="checkbox"
          name="smsConsent"
          value="yes"
          className="accent-dt-gold-text mt-0.5 size-4 shrink-0"
        />
        <span>
          {t(lang, 'about.contact.consent').replace('{name}', site.name)}
        </span>
      </label>
    </fieldset>
  );
}

function FieldTick() {
  return <span aria-hidden className="bg-dt-gold block h-px w-4" />;
}

function Required() {
  return (
    <span aria-hidden className="text-dt-gold-text">
      *
    </span>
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
