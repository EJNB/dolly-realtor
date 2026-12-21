'use client';

// Shared pieces of Dolly's lead forms (About "Let's talk" and the Contact page):
// submit state, status banners, submit button, TCPA consent and legal note.
import { AlertCircle, CheckCircle2, Loader2, MoveUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  type ComponentProps,
  type SubmitEvent,
  useCallback,
  useState,
} from 'react';

import { actions } from 'astro:actions';

import { Button } from '@/components/ui/button';
import { site } from '@/data/site';
import { getLocalizedPath, t, type Lang } from '@/i18n';
import type {
  BuyerLead,
  EventLead,
  GeneralLead,
  SellerLead,
} from '@/lib/forms/lead-schemas';
import { cn } from '@/lib/utils';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export type LeadStatus = 'idle' | 'submitting' | 'success' | 'error';

export const leadLabelClass =
  'gap-2 text-[0.5625rem] tracking-[0.25em] text-dt-navy/75 uppercase';

// Language and path of the current page, sent with every lead.
function pageContext() {
  const lang: Lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  return { lang, page: window.location.pathname };
}

// For the Contact page and About "Let's talk" forms (plain form fields).
// `source` names the form, for the email Dolly receives.
export function useLeadSubmit(source: 'contact' | 'about') {
  const [status, setStatus] = useState<LeadStatus>('idle');

  const onSubmit = useCallback(
    async (e: SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      setStatus('submitting');
      const form = new FormData(e.currentTarget);
      const field = (name: string) => {
        const value = form.get(name);
        return typeof value === 'string' && value !== '' ? value : undefined;
      };
      const { error } = await actions.sendLead({
        kind: 'contact',
        source,
        ...pageContext(),
        data: {
          name: field('name') ?? '',
          email: field('email') ?? '',
          phone: field('phone'),
          help: field('help') as GeneralLead['help'],
          market: field('market'),
          message: field('message') ?? '',
          smsConsent: form.get('smsConsent') === 'on',
        },
      });
      setStatus(error ? 'error' : 'success');
    },
    [source],
  );

  const locked = status === 'submitting' || status === 'success';
  return { status, onSubmit, locked };
}

export type LeadKind = 'buyer' | 'seller' | 'event';

type LeadData = {
  buyer: BuyerLead;
  seller: SellerLead;
  event: EventLead;
};

// For forms validated with React Hook Form: receives the parsed values.
// `source` names the page the lead came from (a service's translationKey).
export function useLeadSend<K extends LeadKind>(kind: K, source?: string) {
  const [status, setStatus] = useState<LeadStatus>('idle');

  const send = useCallback(
    async (data: LeadData[K]) => {
      setStatus('submitting');
      const { error } = await actions.sendLead({
        kind,
        source,
        ...pageContext(),
        data,
      } as Parameters<typeof actions.sendLead>[0]);
      setStatus(error ? 'error' : 'success');
    },
    [kind, source],
  );

  const locked = status === 'submitting' || status === 'success';
  return { status, send, locked };
}

export function LeadStatusBanner({
  lang,
  status,
}: {
  lang: Lang;
  status: LeadStatus;
}) {
  if (status !== 'success' && status !== 'error') return null;
  const success = status === 'success';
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
      <span>
        {success
          ? t(lang, 'form.success')
          : t(lang, 'form.error').replace('{email}', site.contact.email)}
      </span>
    </motion.div>
  );
}

export function LeadSubmitButton({
  lang,
  status,
  className,
  label,
}: {
  lang: Lang;
  status: LeadStatus;
  className?: string;
  label?: string;
}) {
  const busy = status === 'submitting';
  return (
    <Button
      type="submit"
      size="lg"
      disabled={busy || status === 'success'}
      className={cn(
        'text-dt-navy bg-[image:var(--dt-gold-gradient)] hover:brightness-105',
        className,
      )}
    >
      {busy ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          {t(lang, 'form.sending')}
        </>
      ) : (
        <>
          {label ?? t(lang, 'form.submit')}
          <MoveUpRight />
        </>
      )}
    </Button>
  );
}

// TCPA: optional and unchecked by default; consent is never required.
// `inputProps` lets React Hook Form register the checkbox.
export function LeadConsent({
  lang,
  className,
  inputProps,
}: {
  lang: Lang;
  className?: string;
  inputProps?: ComponentProps<'input'>;
}) {
  return (
    <label
      className={cn(
        'text-dt-graphite flex items-start gap-3 text-xs leading-relaxed',
        className,
      )}
    >
      <input
        type="checkbox"
        name="smsConsent"
        value="yes"
        className="accent-dt-gold-text mt-0.5 size-4 shrink-0"
        {...inputProps}
      />
      <span>{t(lang, 'form.consent').replace('{name}', site.name)}</span>
    </label>
  );
}

// Legal pages only exist in English for now.
// TODO(es): link the Spanish versions once they are published.
export function LeadLegalNote({ lang }: { lang: Lang }) {
  return (
    <p className="text-dt-graphite text-xs leading-relaxed">
      {t(lang, 'form.privacyNote')}{' '}
      <a
        href={getLocalizedPath('/legal/privacy-policy/', 'en')}
        className="text-dt-navy decoration-dt-gold underline underline-offset-4"
      >
        {t(lang, 'form.privacyPolicy')}
      </a>
      {' · '}
      <a
        href={getLocalizedPath('/legal/sms-terms/', 'en')}
        className="text-dt-navy decoration-dt-gold underline underline-offset-4"
      >
        {t(lang, 'form.smsTerms')}
      </a>
    </p>
  );
}

export function FieldTick() {
  return <span aria-hidden className="bg-dt-gold block h-px w-4" />;
}

export function Required() {
  return (
    <span aria-hidden className="text-dt-gold-text">
      *
    </span>
  );
}
