'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import {
  ChoiceField,
  Honeypot,
  SelectField,
  StepActions,
  StepHeader,
  TextAreaField,
  TextField,
  useFormSteps,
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
  OCCUPANCY,
  SELLER_STATES,
  sellerLeadSchema,
  TIMELINES,
  type SellerLead,
} from '@/lib/forms/lead-schemas';

const options = (lang: Lang, prefix: string, values: readonly string[]) =>
  values.map((value) => ({
    value,
    label: t(lang, `${prefix}.${value}` as UiKey),
  }));

function SellerLeadForm({
  lang,
  source = 'seller-guide',
}: {
  lang: Lang;
  source?: string;
}) {
  const { status, send, locked } = useLeadSend<SellerLead>('seller', source);
  const {
    register,
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(sellerLeadSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      zip: '',
      message: '',
      smsConsent: false,
      website: '',
    },
  });

  const { step, isLast, next, back } = useFormSteps(trigger, [
    ['firstName', 'lastName', 'email', 'phone'],
    ['address', 'city', 'state', 'zip', 'timeline', 'occupancy'],
    ['message', 'smsConsent'],
  ]);
  const titles = [
    t(lang, 'leadForm.group.contact'),
    t(lang, 'leadForm.group.property'),
    t(lang, 'leadForm.group.comments'),
  ];

  return (
    <form
      noValidate
      onSubmit={
        isLast
          ? handleSubmit(send)
          : (e) => {
              e.preventDefault();
              void next();
            }
      }
      className="relative"
    >
      <Honeypot lang={lang} registration={register('website')} />
      <StepHeader lang={lang} step={step} titles={titles} />
      <fieldset
        disabled={locked}
        className="grid grid-cols-1 gap-6 transition-opacity disabled:opacity-60 sm:grid-cols-2"
      >
        {step === 0 && (
          <>
            <TextField
              lang={lang}
              id="seller-first-name"
              label={t(lang, 'leadForm.field.firstName')}
              autoComplete="given-name"
              required
              error={errors.firstName}
              registration={register('firstName')}
            />
            <TextField
              lang={lang}
              id="seller-last-name"
              label={t(lang, 'leadForm.field.lastName')}
              autoComplete="family-name"
              required
              error={errors.lastName}
              registration={register('lastName')}
            />
            <TextField
              lang={lang}
              id="seller-email"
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
              id="seller-phone"
              label={t(lang, 'form.field.phone')}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={t(lang, 'form.field.phonePlaceholder')}
              required
              error={errors.phone}
              registration={register('phone')}
            />
          </>
        )}
        {step === 1 && (
          <>
            <TextField
              lang={lang}
              id="seller-address"
              label={t(lang, 'leadForm.field.address')}
              autoComplete="street-address"
              error={errors.address}
              registration={register('address')}
              className="sm:col-span-full"
            />
            <TextField
              lang={lang}
              id="seller-city"
              label={t(lang, 'leadForm.field.city')}
              autoComplete="address-level2"
              error={errors.city}
              registration={register('city')}
            />
            <SelectField
              lang={lang}
              id="seller-state"
              label={t(lang, 'leadForm.field.state')}
              control={control}
              name="state"
              options={options(lang, 'leadForm.state', SELLER_STATES)}
            />
            <TextField
              lang={lang}
              id="seller-zip"
              label={t(lang, 'leadForm.field.zip')}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              error={errors.zip}
              registration={register('zip')}
            />
            <SelectField
              lang={lang}
              id="seller-timeline"
              label={t(lang, 'leadForm.field.sellTimeline')}
              control={control}
              name="timeline"
              options={options(lang, 'leadForm.timeline', TIMELINES)}
            />
            <ChoiceField
              lang={lang}
              id="seller-occupancy"
              legend={t(lang, 'leadForm.field.occupancy')}
              registration={register('occupancy')}
              options={options(lang, 'leadForm.occupancy', OCCUPANCY)}
              error={errors.occupancy}
            />
          </>
        )}
        {step === 2 && (
          <>
            <TextAreaField
              lang={lang}
              id="seller-message"
              label={t(lang, 'form.field.message')}
              placeholder={t(lang, 'leadForm.field.sellerMessagePlaceholder')}
              error={errors.message}
              registration={register('message')}
              className="sm:col-span-full"
            />

            <LeadConsent
              lang={lang}
              className="sm:col-span-full"
              inputProps={register('smsConsent')}
            />
          </>
        )}
      </fieldset>

      <div className="mt-6 space-y-4">
        <LeadStatusBanner lang={lang} status={status} />
        <StepActions
          lang={lang}
          step={step}
          isLast={isLast}
          onBack={back}
          submit={
            <LeadSubmitButton
              lang={lang}
              status={status}
              label={t(lang, 'leadForm.submit.seller')}
            />
          }
        />
        <LeadLegalNote lang={lang} />
      </div>
    </form>
  );
}

export default SellerLeadForm;
