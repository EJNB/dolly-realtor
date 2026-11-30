'use client';

// React Hook Form fields in the lead-form style: label with gold tick,
// aria-invalid, and an error message linked through aria-describedby.
// Error messages arrive as i18n keys from src/lib/forms/lead-schemas.ts.
import { MoveLeft, MoveRight } from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  Controller,
  type Control,
  type FieldError,
  type FieldValues,
  type Path,
  type UseFormRegisterReturn,
  type UseFormTrigger,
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

// Multi-step forms: each step lists the fields validated before moving on.
// Values survive between steps because RHF keeps unmounted fields' values.
export function useFormSteps<T extends FieldValues>(
  trigger: UseFormTrigger<T>,
  steps: Path<T>[][],
) {
  const [step, setStep] = useState(0);
  const last = steps.length - 1;
  const next = async () => {
    const valid = await trigger(steps[step], { shouldFocus: true });
    if (valid) setStep((current) => Math.min(current + 1, last));
  };
  const back = () => setStep((current) => Math.max(current - 1, 0));
  return { step, last, isLast: step === last, next, back };
}

// Progress bar and step title. After the first render, focus moves to the
// title so screen readers announce the new step.
export function StepHeader({
  lang,
  step,
  titles,
}: {
  lang: Lang;
  step: number;
  titles: string[];
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) headingRef.current?.focus();
    mounted.current = true;
  }, [step]);

  return (
    <div className="mb-6">
      <div className="flex gap-1.5" aria-hidden>
        {titles.map((title, i) => (
          <span
            key={title}
            className={cn(
              'h-1 flex-1 rounded-full transition-colors duration-300',
              i <= step
                ? 'bg-[image:var(--dt-gold-gradient)]'
                : 'bg-dt-silver/60',
            )}
          />
        ))}
      </div>
      <p className="text-dt-gold-text mt-4 font-mono text-[0.625rem] tracking-[0.2em] uppercase">
        {t(lang, 'leadForm.step')
          .replace('{n}', String(step + 1))
          .replace('{total}', String(titles.length))}
      </p>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-dt-navy mt-1 text-xl font-normal tracking-tight outline-none"
      >
        {titles[step]}
      </h3>
    </div>
  );
}

// Pressing a step button must not blur the field first: the blur clears
// that field's error, the button moves up and the click would miss it.
const keepFocus = (e: MouseEvent<HTMLElement>) => e.preventDefault();

// Back and Next buttons; on the last step `submit` replaces Next.
export function StepActions({
  lang,
  step,
  isLast,
  onBack,
  submit,
}: {
  lang: Lang;
  step: number;
  isLast: boolean;
  onBack: () => void;
  submit: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {step > 0 && (
        <button
          type="button"
          onMouseDown={keepFocus}
          onClick={onBack}
          className="border-dt-navy/25 text-dt-navy hover:border-dt-navy/50 inline-flex h-12 items-center gap-2 rounded-4xl border bg-white px-6 text-sm font-medium transition-colors"
        >
          <MoveLeft className="size-4" strokeWidth={1.5} />
          {t(lang, 'leadForm.back')}
        </button>
      )}
      {isLast ? (
        submit
      ) : (
        <button
          type="submit"
          onMouseDown={keepFocus}
          className="text-dt-navy inline-flex h-12 items-center gap-2 rounded-4xl bg-[image:var(--dt-gold-gradient)] px-6 text-sm font-medium transition hover:brightness-105"
        >
          {t(lang, 'leadForm.next')}
          <MoveRight className="size-4" strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}
