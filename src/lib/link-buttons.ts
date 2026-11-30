// Button styles for plain links in .astro files: shadcn's Button can't wrap a
// link there (asChild needs a React child), so links take its classes.
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const goldLinkButton = cn(
  buttonVariants({ size: 'lg' }),
  'text-dt-navy bg-[image:var(--dt-gold-gradient)] hover:brightness-105',
);

export const outlineLinkButton = cn(
  buttonVariants({ size: 'lg', variant: 'outline' }),
  'border-dt-navy/25 text-dt-navy hover:border-dt-navy/50 bg-white',
);
