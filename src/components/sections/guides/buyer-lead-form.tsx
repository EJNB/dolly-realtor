'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { MoveUpRight } from 'lucide-react';
import { useForm } from 'react-hook-form';

import {
  ChoiceField,
  FormGroupTitle,
  Honeypot,
  SelectField,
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
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';
import {
  buyerLeadSchema,
  PRICE_RANGES,
  PROPERTY_TYPES,
  TIMELINES,
  YES_NO,
  type BuyerLead,
} from '@/lib/forms/lead-schemas';

const options = (lang: Lang, prefix: string, values: readonly string[]) =>
  values.map((value) => ({
    value,
    label: t(lang, `${prefix}.${value}` as UiKey),
  }));

function BuyerLeadForm({
  lang,
  source = 'buyer-guide',
}: {
  lang: Lang;
  source?: string;
}) {
  const { status, send, locked } = useLeadSend<BuyerLead>('buyer', source);
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(buyerLeadSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      area: '',
      message: '',
      smsConsent: false,
      website: '',
    },
  });
  const { mortgage } = site.licenses;
  const needsPreApproval = watch('preApproved') === 'no';

  return (
    <form noValidate onSubmit={handleSubmit(send)} className="relative">
      <Honeypot lang={lang} registration={register('website')} />
      <fieldset
        disabled={locked}
        className="grid grid-cols-1 gap-6 transition-opacity disabled:opacity-60 sm:grid-cols-2"
      >
        <FormGroupTitle>{t(lang, 'leadForm.group.contact')}</FormGroupTitle>
        <TextField
          lang={lang}
          id="buyer-first-name"
          label={t(lang, 'leadForm.field.firstName')}
          autoComplete="given-name"
          required
          error={errors.firstName}
          registration={register('firstName')}
        />
        <TextField
          lang={lang}
          id="buyer-last-name"
          label={t(lang, 'leadForm.field.lastName')}
          autoComplete="family-name"
          required
          error={errors.lastName}
          registration={register('lastName')}
        />
        <TextField
          lang={lang}
          id="buyer-email"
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
          id="buyer-phone"
          label={t(lang, 'form.field.phone')}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={t(lang, 'form.field.phonePlaceholder')}
          required
          error={errors.phone}
          registration={register('phone')}
        />

        <FormGroupTitle>{t(lang, 'leadForm.group.buying')}</FormGroupTitle>
        <TextField
          lang={lang}
          id="buyer-area"
          label={t(lang, 'leadForm.field.area')}
          placeholder={t(lang, 'leadForm.field.areaPlaceholder')}
          error={errors.area}
          registration={register('area')}
          className="sm:col-span-full"
        />
        <SelectField
          lang={lang}
          id="buyer-price"
          label={t(lang, 'leadForm.field.priceRange')}
          control={control}
          name="priceRange"
          options={options(lang, 'leadForm.priceRange', PRICE_RANGES)}
        />
        <SelectField
          lang={lang}
          id="buyer-type"
          label={t(lang, 'leadForm.field.propertyType')}
          control={control}
          name="propertyType"
          options={options(lang, 'leadForm.propertyType', PROPERTY_TYPES)}
        />
        <SelectField
          lang={lang}
          id="buyer-timeline"
          label={t(lang, 'leadForm.field.buyTimeline')}
          control={control}
          name="timeline"
          options={options(lang, 'leadForm.timeline', TIMELINES)}
        />
        <ChoiceField
          lang={lang}
          id="buyer-preapproved"
          legend={t(lang, 'leadForm.field.preApproved')}
          registration={register('preApproved')}
          options={options(lang, 'leadForm.yesNo', YES_NO)}
          error={errors.preApproved}
        >
          {needsPreApproval && (
            <p className="text-dt-graphite text-xs leading-relaxed">
              {t(lang, 'leadForm.preApprovalHint')
                .replace('{company}', mortgage.company)
                .replace('{nmls}', mortgage.companyNmls)}{' '}
              <a
                href={mortgage.preApprovalUrl}
                target="_blank"
                rel="noopener"
                className="text-dt-gold-text inline-flex items-center gap-1 hover:underline"
              >
                {t(lang, 'mortgage.cta.preApproval')}
                <MoveUpRight aria-hidden className="size-3" />
                <span className="sr-only">
                  ({t(lang, 'a11y.opensInNewTab')})
                </span>
              </a>
            </p>
          )}
        </ChoiceField>

        <FormGroupTitle>{t(lang, 'leadForm.group.comments')}</FormGroupTitle>
        <TextAreaField
          lang={lang}
          id="buyer-message"
          label={t(lang, 'form.field.message')}
          placeholder={t(lang, 'leadForm.field.buyerMessagePlaceholder')}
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
          label={t(lang, 'leadForm.submit.buyer')}
        />
        <LeadLegalNote lang={lang} />
      </div>
    </form>
  );
}

export default BuyerLeadForm;
