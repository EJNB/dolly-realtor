'use client';

import { Mail, Phone } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

import {
  LeadConsent,
  LeadLegalNote,
  LeadStatusBanner,
  LeadSubmitButton,
  useLeadSubmit,
} from '@/components/elements/lead-form';
import ResponsivePicture from '@/components/elements/responsive-picture';
import { Badge } from '@/components/ui/badge';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { site } from '@/data/site';
import { t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Verdict's contact hero: Dolly's portrait with a quote on the left,
// her phones, email and a short lead form on the right.
function ContactHero({ lang, photo }: { lang: Lang; photo: ResponsivePhoto }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <PortraitPanel lang={lang} photo={photo} />
          <FormPanel lang={lang} />
        </div>
      </section>
    </MotionConfig>
  );
}

function PortraitPanel({
  lang,
  photo,
}: {
  lang: Lang;
  photo: ResponsivePhoto;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: EASE_OUT }}
      className="relative aspect-[4/5] w-full lg:aspect-auto lg:min-h-full"
    >
      <ResponsivePicture
        photo={photo}
        sizes="(min-width: 1024px) 50vw, 100vw"
      />

      {/* Soften the top of the photo so the navbar stays legible over it. */}
      <div
        aria-hidden
        className="via-dt-ivory/30 from-dt-ivory/85 pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b to-transparent md:h-32"
      />

      <motion.figure
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.4 }}
        className="bg-dt-ivory/80 ring-dt-gold/30 absolute bottom-6 left-6 max-w-[20rem] rounded-xl p-6 ring-1 backdrop-blur-md md:bottom-10 md:left-10 md:max-w-sm md:p-7"
      >
        <span
          aria-hidden
          className="text-dt-gold-text block text-4xl leading-none"
        >
          “
        </span>
        <blockquote className="text-dt-navy mt-2 text-base leading-snug font-light tracking-tight md:text-lg">
          {t(lang, 'contactPage.hero.quote')}
        </blockquote>
        <figcaption className="mt-5 text-sm leading-tight">
          <div className="text-dt-navy font-light">{site.name}</div>
          <div className="text-dt-graphite mt-1 text-xs md:text-sm">
            {t(lang, 'contactPage.hero.role').replace(
              '{company}',
              site.licenses.realEstate.company,
            )}
          </div>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

function FormPanel({ lang }: { lang: Lang }) {
  const { contact } = site;
  const phones = [
    { label: t(lang, 'contact.realEstate'), phone: contact.realEstatePhone },
    { label: t(lang, 'contact.mortgage'), phone: contact.mortgagePhone },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 }}
      className="bg-ivory-gradient flex flex-col justify-center px-6 py-16 md:px-14 md:py-24 lg:px-20 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-md">
        <Badge variant="outline" size="lg" className="border-dt-gold/50">
          <span className="bg-dt-gold size-1 rounded-full" />
          {t(lang, 'contactPage.hero.badge')}
          <span className="bg-dt-gold size-1 rounded-full" />
        </Badge>

        <h1 className="text-dt-navy mt-7 text-4xl leading-[1.02] font-light tracking-tight md:text-5xl">
          {t(lang, 'contactPage.hero.title')}
        </h1>

        <ul className="mt-6 flex flex-col gap-2 text-sm">
          {phones.map(({ label, phone }) => (
            <li key={label}>
              <a
                href={phone.href}
                className="text-dt-navy hover:text-dt-gold-text inline-flex items-center gap-2 transition-colors"
              >
                <Phone aria-hidden className="text-dt-gold-text size-3.5" />
                <span className="text-dt-graphite">{label}</span>
                {phone.display}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="text-dt-navy hover:text-dt-gold-text inline-flex items-center gap-2 transition-colors"
            >
              <Mail aria-hidden className="text-dt-gold-text size-3.5" />
              {contact.email}
            </a>
          </li>
        </ul>

        <div className="mt-10">
          <ShortForm lang={lang} />
        </div>
      </div>
    </motion.div>
  );
}

// Verdict's short form (labels read by screen readers, placeholders shown),
// plus the optional phone with TCPA consent that Dolly's forms require.
function ShortForm({ lang }: { lang: Lang }) {
  const { status, onSubmit, locked } = useLeadSubmit('contact');
  const fields = [
    { id: 'name', type: 'text', autoComplete: 'name', required: true },
    { id: 'email', type: 'email', autoComplete: 'email', required: true },
    { id: 'phone', type: 'tel', autoComplete: 'tel', required: false },
  ] as const;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <fieldset
        disabled={locked}
        className="space-y-4 transition-opacity disabled:opacity-60"
      >
        {fields.map((field) => (
          <Field key={field.id}>
            <FieldLabel
              htmlFor={`contact-page-${field.id}`}
              className="sr-only"
            >
              {t(lang, `form.field.${field.id}`)}
            </FieldLabel>
            <Input
              id={`contact-page-${field.id}`}
              name={field.id}
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={`${t(lang, `form.field.${field.id}`)}${field.required ? ' *' : ''}`}
              required={field.required}
              className="bg-white"
            />
          </Field>
        ))}

        <Field>
          <FieldLabel htmlFor="contact-page-message" className="sr-only">
            {t(lang, 'form.field.message')}
          </FieldLabel>
          <Textarea
            id="contact-page-message"
            name="message"
            rows={5}
            placeholder={`${t(lang, 'form.field.message')} *`}
            required
            className="resize-none bg-white"
          />
        </Field>

        <LeadConsent lang={lang} />
      </fieldset>

      <div className="space-y-4 pt-1">
        <LeadStatusBanner lang={lang} status={status} />
        <LeadSubmitButton lang={lang} status={status} className="w-full" />
        <LeadLegalNote lang={lang} />
      </div>
    </form>
  );
}

export default ContactHero;
