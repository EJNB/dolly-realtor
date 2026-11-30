'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import {
  ChoiceField,
  FormGroupTitle,
  Honeypot,
  TextAreaField,
  TextField,
} from '@/components/elements/lead-fields';
import {
  LeadConsent,
  LeadLegalNote,
  LeadStatusBanner,
  LeadSubmitButton,
  useLeadSend,
} from '@/components/elements/lead-form';
import { t, type Lang, type UiKey } from '@/i18n';
import {
  ATTENDANCE,
  EVENT_INTERESTS,
  eventLeadSchema,
  type EventLead,
} from '@/lib/forms/lead-schemas';

const options = (lang: Lang, prefix: string, values: readonly string[]) =>
  values.map((value) => ({
    value,
    label: t(lang, `${prefix}.${value}` as UiKey),
  }));

function EventLeadForm({ lang }: { lang: Lang }) {
  const { status, send, locked } = useLeadSend<EventLead>('event', 'events');
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(eventLeadSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      organization: '',
      message: '',
      smsConsent: false,
      website: '',
    },
  });
  const isSpeaking = watch('interest') === 'speaking';

  return (
    <form noValidate onSubmit={handleSubmit(send)} className="relative">
      <Honeypot lang={lang} registration={register('website')} />
      <fieldset
        disabled={locked}
        className="grid grid-cols-1 gap-6 transition-opacity disabled:opacity-60 sm:grid-cols-2"
      >
        <ChoiceField
          lang={lang}
          id="event-interest"
          legend={t(lang, 'eventForm.interest')}
          registration={register('interest')}
          options={options(lang, 'eventForm.interest', EVENT_INTERESTS)}
          error={errors.interest}
          className="sm:col-span-full"
        />

        <FormGroupTitle>{t(lang, 'leadForm.group.contact')}</FormGroupTitle>
        <TextField
          lang={lang}
          id="event-first-name"
          label={t(lang, 'leadForm.field.firstName')}
          autoComplete="given-name"
          required
          error={errors.firstName}
          registration={register('firstName')}
        />
        <TextField
          lang={lang}
          id="event-last-name"
          label={t(lang, 'leadForm.field.lastName')}
          autoComplete="family-name"
          required
          error={errors.lastName}
          registration={register('lastName')}
        />
        <TextField
          lang={lang}
          id="event-email"
          label={t(lang, 'form.field.email')}
          type="email"
          autoComplete="email"
          placeholder={t(lang, 'form.field.emailPlaceholder')}
          required
          error={errors.email}
          registration={register('email')}
        />
        <TextField
          lang={lang}
          id="event-phone"
          label={t(lang, 'form.field.phone')}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={t(lang, 'form.field.phonePlaceholder')}
          required
          error={errors.phone}
          registration={register('phone')}
        />

        {isSpeaking ? (
          <TextField
            lang={lang}
            id="event-organization"
            label={t(lang, 'eventForm.organization')}
            autoComplete="organization"
            error={errors.organization}
            registration={register('organization')}
            className="sm:col-span-full"
          />
        ) : (
          <ChoiceField
            lang={lang}
            id="event-attendance"
            legend={t(lang, 'eventForm.attendance')}
            registration={register('attendance')}
            options={options(lang, 'eventForm.attendance', ATTENDANCE)}
            error={errors.attendance}
            className="sm:col-span-full"
          />
        )}

        <TextAreaField
          lang={lang}
          id="event-message"
          label={t(lang, 'form.field.message')}
          placeholder={t(
            lang,
            isSpeaking
              ? 'eventForm.speakingPlaceholder'
              : 'eventForm.messagePlaceholder',
          )}
          error={errors.message}
          registration={register('message')}
          className="sm:col-span-full"
        />

        <LeadConsent
          lang={lang}
          className="sm:col-span-full"
          inputProps={register('smsConsent')}
        />
      </fieldset>

      <div className="mt-6 space-y-4">
        <LeadStatusBanner lang={lang} status={status} />
        <LeadSubmitButton
          lang={lang}
          status={status}
          label={t(
            lang,
            isSpeaking ? 'eventForm.submit.speaking' : 'eventForm.submit',
          )}
        />
        <LeadLegalNote lang={lang} />
      </div>
    </form>
  );
}

export default EventLeadForm;
