// Validation for the buyer and seller lead forms. Error messages are i18n
// keys, so the same schema can validate on the server once leads are posted.
import { z } from 'astro/zod';

export const PRICE_RANGES = [
  'under250',
  'from250to400',
  'from400to600',
  'from600to1m',
  'over1m',
  'notSure',
] as const;

export const PROPERTY_TYPES = [
  'singleFamily',
  'condo',
  'townhouse',
  'multiFamily',
  'newConstruction',
  'investment',
  'notSure',
] as const;

export const TIMELINES = [
  'asap',
  'within3',
  'from3to6',
  'from6to12',
  'over12',
  'notSure',
] as const;

export const YES_NO = ['yes', 'no'] as const;

export const OCCUPANCY = ['owner', 'tenant', 'vacant'] as const;

export const EVENT_INTERESTS = [
  'investorSeminar',
  'firstHomeWorkshop',
  'speaking',
] as const;

export const ATTENDANCE = ['inPerson', 'virtual', 'either'] as const;

// Dolly is licensed for real estate in Florida and Kentucky.
export const SELLER_STATES = ['FL', 'KY'] as const;

const required = (max: number) =>
  z
    .string()
    .trim()
    .min(1, 'form.error.required')
    .max(max, 'form.error.tooLong');

const optionalText = (max: number) =>
  z.string().trim().max(max, 'form.error.tooLong').optional();

// US numbers: 10 digits, with or without a leading 1 and any formatting.
const usPhone = z
  .string()
  .trim()
  .min(1, 'form.error.required')
  .refine(
    (value) => /^1?\d{10}$/.test(value.replace(/\D/g, '')),
    'form.error.phone',
  );

const contactFields = {
  firstName: required(80),
  lastName: required(80),
  email: z
    .string()
    .trim()
    .min(1, 'form.error.required')
    .pipe(z.email('form.error.email')),
  phone: usPhone,
  message: optionalText(2000),
  smsConsent: z.boolean(),
  // Honeypot: hidden from people, filled in by bots.
  website: z.string().max(0).optional(),
};

const optionalChoice = <T extends readonly [string, ...string[]]>(values: T) =>
  z.enum(values).nullish();

export const buyerLeadSchema = z.object({
  ...contactFields,
  area: optionalText(120),
  priceRange: optionalChoice(PRICE_RANGES),
  propertyType: optionalChoice(PROPERTY_TYPES),
  timeline: optionalChoice(TIMELINES),
  preApproved: optionalChoice(YES_NO),
});

export const sellerLeadSchema = z.object({
  ...contactFields,
  address: optionalText(160),
  city: optionalText(80),
  state: optionalChoice(SELLER_STATES),
  zip: z
    .string()
    .trim()
    .regex(/^(\d{5})?$/, 'form.error.zip')
    .optional(),
  timeline: optionalChoice(TIMELINES),
  occupancy: optionalChoice(OCCUPANCY),
});

// "Let me know about the next event", or an invitation for Dolly to speak.
export const eventLeadSchema = z.object({
  ...contactFields,
  interest: z.enum(EVENT_INTERESTS, 'form.error.required'),
  attendance: optionalChoice(ATTENDANCE),
  organization: optionalText(120),
});

export type BuyerLead = z.infer<typeof buyerLeadSchema>;
export type SellerLead = z.infer<typeof sellerLeadSchema>;
export type EventLead = z.infer<typeof eventLeadSchema>;
