'use client';

// React Hook Form fields in the lead-form style: label with gold tick,
// aria-invalid, and an error message linked through aria-describedby.
// Error messages arrive as i18n keys from src/lib/forms/lead-schemas.ts.
import type { ComponentProps, ReactNode } from 'react';
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
  type UseFormRegisterReturn,
} from 'react-hook-form';

import {
  FieldTick,
  leadLabelClass,
  Required,
} from '@/components/elements/lead-form';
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
import { t, type Lang, type UiKey } from '@/i18n';
import { cn } from '@/lib/utils';

export type Option = { value: string; label: string };

const errorId = (id: string) => `${id}-error`;

function FieldMessage({
  id,
  lang,
  error,
}: {
  id: string;
  lang: Lang;
  error?: FieldError;
}) {
  if (!error?.message) return null;
  return (
    <p id={errorId(id)} className="text-destructive text-xs">
      {t(lang, error.message as UiKey)}
    </p>
  );
}

function Label({
  htmlFor,
  label,
  required,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <FieldLabel htmlFor={htmlFor} className={leadLabelClass}>
      <FieldTick /> {label} {required && <Required />}
    </FieldLabel>
  );
}

export function TextField({
  lang,
  id,
  label,
  required,
  error,
  registration,
  className,
  ...inputProps
}: {
  lang: Lang;
  id: string;
  label: string;
  required?: boolean;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  className?: string;
} & Omit<ComponentProps<'input'>, 'id' | 'required'>) {
  return (
    <Field className={className} data-invalid={!!error}>
      <Label htmlFor={id} label={label} required={required} />
      <Input
        id={id}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? errorId(id) : undefined}
        {...inputProps}
        {...registration}
      />
      <FieldMessage id={id} lang={lang} error={error} />
    </Field>
  );
}

export function TextAreaField({
  lang,
  id,
  label,
  error,
  registration,
  placeholder,
  className,
}: {
  lang: Lang;
  id: string;
  label: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  placeholder?: string;
  className?: string;
}) {
  return (
    <Field className={className} data-invalid={!!error}>
      <Label htmlFor={id} label={label} />
      <Textarea
        id={id}
        rows={3}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? errorId(id) : undefined}
        className="resize-none"
        {...registration}
      />
      <FieldMessage id={id} lang={lang} error={error} />
    </Field>
  );
}

export function SelectField<T extends FieldValues>({
  lang,
  id,
  label,
  control,
  name,
  options,
  className,
}: {
  lang: Lang;
  id: string;
  label: string;
  control: Control<T>;
  name: Path<T>;
  options: Option[];
  className?: string;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field className={className} data-invalid={!!fieldState.error}>
          <Label htmlFor={id} label={label} />
          <Select
            name={field.name}
            value={field.value ?? ''}
            onValueChange={field.onChange}
            disabled={field.disabled}
          >
            <SelectTrigger
              id={id}
              ref={field.ref}
              onBlur={field.onBlur}
              aria-invalid={!!fieldState.error}
              className="w-full"
            >
              <SelectValue placeholder={t(lang, 'leadForm.select')} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldMessage id={id} lang={lang} error={fieldState.error} />
        </Field>
      )}
    />
  );
}

// Radio group drawn as pills; the native radios stay keyboard accessible.
export function ChoiceField({
  lang,
  id,
  legend,
  registration,
  options,
  error,
  className,
  children,
}: {
  lang: Lang;
  id: string;
  legend: string;
  registration: UseFormRegisterReturn;
  options: Option[];
  error?: FieldError;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <fieldset
      className={cn('flex flex-col gap-3', className)}
      aria-describedby={error ? errorId(id) : undefined}
    >
      <legend className={cn(leadLabelClass, 'mb-3 flex items-center')}>
        <FieldTick /> {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="border-dt-silver text-dt-navy has-[:checked]:border-dt-gold has-[:checked]:bg-dt-ivory has-[:focus-visible]:ring-dt-gold/50 cursor-pointer rounded-full border bg-white px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2"
          >
            <input
              type="radio"
              value={option.value}
              className="sr-only"
              {...registration}
            />
            {option.label}
          </label>
        ))}
      </div>
      {children}
      <FieldMessage id={id} lang={lang} error={error} />
    </fieldset>
  );
}

// Off-screen field that only bots fill in; the schema rejects any value.
export function Honeypot({
  lang,
  registration,
}: {
  lang: Lang;
  registration: UseFormRegisterReturn;
}) {
  return (
    <div
      aria-hidden
      className="absolute -left-[9999px] h-px w-px overflow-hidden"
    >
      <label>
        {t(lang, 'leadForm.honeypot')}
        <input type="text" tabIndex={-1} autoComplete="off" {...registration} />
      </label>
    </div>
  );
}

export function FormGroupTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-dt-navy border-dt-silver/70 col-span-full border-b pb-2 text-base font-normal tracking-tight">
      {children}
    </h3>
  );
}
