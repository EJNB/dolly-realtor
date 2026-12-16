'use client';

import { ChevronDown, Menu, MoveUpRight, Phone, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  navEntries,
  type MenuKey,
  type NavEntry,
  type NavMenu,
} from '@/data/navigation';
import {
  hasDarkHero,
  linkAttrs,
  routePath,
  type LinkTarget,
} from '@/data/routes';
import { site } from '@/data/site';
import { languages, t, type Lang } from '@/i18n';
import type { ResponsivePhoto } from '@/lib/photos';
import { cn } from '@/lib/utils';

// Hover intent: a short grace period so the panel survives the gap between
// a trigger and the panel below it.
const CLOSE_DELAY_MS = 140;

const goldButton =
  'text-dt-navy bg-[image:var(--dt-gold-gradient)] hover:brightness-105';

const withSlash = (path: string) => (path.endsWith('/') ? path : `${path}/`);

const navMenus = navEntries.filter(
  (entry): entry is NavMenu => entry.kind === 'menu',
);

function Navbar({
  lang,
  pathname = '/',
  alternates,
  photos,
}: {
  lang: Lang;
  pathname?: string;
  alternates?: Partial<Record<Lang, string>>;
  photos: Record<MenuKey, ResponsivePhoto>;
}) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const isDarkHero = hasDarkHero(pathname);

  const current = withSlash(pathname);
  // Only whole pages count; a link to a section of a page never marks it.
  const isCurrent = (target: LinkTarget) =>
    typeof target === 'string' &&
    withSlash(routePath(target, lang)) === current;
  const isEntryActive = (entry: NavEntry) =>
    entry.kind === 'link'
      ? isCurrent(entry.route)
      : entry.groups.some((group) =>
          group.links.some((link) => isCurrent(link.route)),
        );

  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - lastY.current;
    lastY.current = y;
    if (y < 20) {
      setHidden(false);
      setScrolled(false);
    } else if (delta > 3) {
      setHidden(true);
      setScrolled(true);
      setOpenMenu(null);
    } else if (delta < -3) {
      setHidden(false);
    }
  });

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(
      () => setOpenMenu(null),
      CLOSE_DELAY_MS,
    );
  };

  // Close the panels when the route changes.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  // Desktop panel: close on Escape (returning focus to its trigger) and on a
  // click outside the header.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenMenu(null);
      document.getElementById(`nav-trigger-${openMenu}`)?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openMenu]);

  // Mobile drawer: lock scroll and close on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => () => cancelClose(), []);

  const activeMenu = navMenus.find((menu) => menu.key === openMenu);

  return (
    <>
      <motion.header
        ref={headerRef}
        className={cn(
          'text-foreground fixed inset-x-0 top-0 z-50 transition-[margin] duration-300',
          (isDarkHero || scrolled) && 'dark',
          scrolled && 'mt-4',
        )}
        animate={{ y: hidden ? '-150%' : '0%' }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') scheduleClose();
        }}
        onPointerEnter={cancelClose}
      >
        <div
          className={cn(
            'relative container transition-[max-width] duration-300',
            scrolled && 'max-w-6xl',
          )}
        >
          <nav
            aria-label={t(lang, 'nav.main')}
            className={cn(
              'flex items-center gap-6 rounded-xl border transition-all duration-300',
              scrolled
                ? 'bg-dt-navy bg-navy-gradient px-3 py-3 shadow-lg sm:px-5'
                : 'border-transparent bg-transparent py-5 shadow-none',
            )}
          >
            <div className="flex shrink-0 items-center lg:flex-1">
              <a href={routePath('home', lang)} className="flex items-center">
                {/* Black logo on light backgrounds, silver once the header turns dark. */}
                <img
                  src="/logo/dolly-torres-lockup-black.svg"
                  alt={site.name}
                  width={503}
                  height={100}
                  className="h-9 w-auto xl:h-10 dark:hidden"
                />
                <img
                  src="/logo/dolly-torres-lockup-silver.svg"
                  alt={site.name}
                  width={503}
                  height={100}
                  className="hidden h-9 w-auto xl:h-10 dark:block"
                />
              </a>
            </div>

            <ul className="hidden items-center gap-6 lg:flex xl:gap-7">
              {navEntries.map((entry) => {
                const isOpen = openMenu === entry.key;
                const active = isEntryActive(entry);
                const itemClass = cn(
                  'hover:text-foreground dark:text-dt-silver-bright relative flex items-center gap-1 py-2 text-sm whitespace-nowrap transition-colors dark:hover:text-white',
                  isOpen || active
                    ? 'text-foreground dark:text-white'
                    : 'text-foreground/75',
                );
                const underline = (isOpen || (active && !openMenu)) && (
                  <motion.span
                    layoutId="nav-underline"
                    aria-hidden
                    className="bg-dt-gold absolute -bottom-0.5 left-0 h-px w-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                );

                if (entry.kind === 'link') {
                  return (
                    <li key={entry.key}>
                      <a
                        href={routePath(entry.route, lang)}
                        aria-current={active ? 'page' : undefined}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse') setOpenMenu(null);
                        }}
                        className={itemClass}
                      >
                        {t(lang, entry.label)}
                        {underline}
                      </a>
                    </li>
                  );
                }

                return (
                  <li key={entry.key}>
                    <button
                      type="button"
                      id={`nav-trigger-${entry.key}`}
                      aria-expanded={isOpen}
                      aria-controls={`nav-panel-${entry.key}`}
                      onClick={() => setOpenMenu(isOpen ? null : entry.key)}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== 'mouse') return;
                        cancelClose();
                        setOpenMenu(entry.key);
                      }}
                      className={itemClass}
                    >
                      {t(lang, entry.label)}
                      <ChevronDown
                        aria-hidden
                        strokeWidth={1.5}
                        className={cn(
                          'size-3.5 transition-transform duration-200',
                          isOpen && 'rotate-180',
                        )}
                      />
                      {underline}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-1 items-center justify-end gap-4">
              <LanguageSwitch
                lang={lang}
                alternates={alternates}
                className="hidden lg:flex"
              />
              <Button
                size="lg"
                className={cn(goldButton, 'hidden xl:inline-flex')}
                asChild
              >
                <a href={routePath('consultation', lang)}>
                  {t(lang, 'nav.cta')}
                </a>
              </Button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={t(lang, 'nav.openMenu')}
                aria-expanded={mobileOpen}
                className="text-foreground hover:bg-foreground/5 dark:text-dt-silver-bright grid size-10 place-items-center rounded-lg transition-colors lg:hidden"
              >
                <Menu className="size-6" strokeWidth={1.5} />
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {activeMenu && (
              <motion.div
                key={activeMenu.key}
                id={`nav-panel-${activeMenu.key}`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-4 top-full mx-auto hidden max-w-5xl pt-3 lg:block"
              >
                <MenuPanel
                  menu={activeMenu}
                  lang={lang}
                  photo={photos[activeMenu.key]}
                  onNavigate={() => setOpenMenu(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        lang={lang}
        alternates={alternates}
      />
    </>
  );
}

function MenuPanel({
  menu,
  lang,
  photo,
  onNavigate,
}: {
  menu: NavMenu;
  lang: Lang;
  photo: ResponsivePhoto;
  onNavigate: () => void;
}) {
  const { mortgage } = site.licenses;
  // Side-by-side groups (Buy and Sell) get one column each.
  const linkColumns =
    menu.groups.filter((group) => !group.compact).length > 1
      ? 'grid-cols-1'
      : 'grid-cols-2';

  return (
    <div className="bg-dt-navy bg-navy-gradient overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
      <div className="grid grid-cols-[1fr_17rem] xl:grid-cols-[1fr_19rem]">
        <div className="flex flex-col gap-6 p-8 xl:p-10">
          <div className="flex gap-10 xl:gap-14">
            {menu.groups.map((group) =>
              group.compact ? (
                <div
                  key={group.title}
                  className="w-56 shrink-0 border-l border-white/10 pl-8 xl:pl-10"
                >
                  <p className="text-gold-gradient font-mono text-[0.625rem] tracking-[0.2em] whitespace-nowrap uppercase">
                    {t(lang, group.title)}
                  </p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          {...linkAttrs(link.route, lang)}
                          onClick={onNavigate}
                          className="text-dt-silver-bright text-sm transition-colors hover:text-white focus-visible:text-white"
                        >
                          {t(lang, link.label)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div key={group.title} className="min-w-0 flex-1">
                  <p className="text-gold-gradient font-mono text-[0.625rem] tracking-[0.2em] uppercase">
                    {t(lang, group.title)}
                  </p>
                  <ul className={cn('mt-3 grid gap-x-6 gap-y-1', linkColumns)}>
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          {...linkAttrs(link.route, lang)}
                          onClick={onNavigate}
                          className="group/link focus-visible:ring-dt-gold/60 -mx-3 block rounded-lg px-3 py-2.5 transition-colors outline-none hover:bg-white/5 focus-visible:bg-white/5 focus-visible:ring-1"
                        >
                          <span className="flex items-center gap-1.5 text-[0.9375rem] font-medium tracking-tight text-white">
                            {t(lang, link.label)}
                            <MoveUpRight
                              aria-hidden
                              strokeWidth={1.5}
                              className="text-dt-gold size-3.5 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100"
                            />
                          </span>
                          {link.description && (
                            <span className="text-dt-silver mt-0.5 block text-[0.8125rem] leading-snug">
                              {t(lang, link.description)}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>
          {menu.viewAll && (
            <a
              href={routePath(menu.viewAll.route, lang)}
              onClick={onNavigate}
              className="text-dt-gold group/all inline-flex items-center gap-2 self-start border-t border-white/10 pt-5 text-sm transition-colors hover:text-white"
            >
              {t(lang, menu.viewAll.label)}
              <MoveUpRight
                aria-hidden
                className="size-3.5 transition-transform group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
              />
            </a>
          )}
        </div>

        <FeatureCard
          menu={menu}
          lang={lang}
          photo={photo}
          onNavigate={onNavigate}
        />
      </div>

      {menu.key === 'mortgage' && (
        <p className="text-dt-silver border-t border-white/10 px-8 py-3 text-xs xl:px-10">
          {t(lang, 'nav.mortgageNote').replace('{company}', mortgage.company)}{' '}
          {t(lang, 'license.originatorNmls')} {mortgage.originatorNmls} ·{' '}
          {t(lang, 'license.companyNmls')} {mortgage.companyNmls} ·{' '}
          <a
            href={site.contact.mortgagePhone.href}
            className="text-dt-silver-bright hover:text-white"
          >
            {site.contact.mortgagePhone.display}
          </a>
        </p>
      )}
    </div>
  );
}

function FeatureCard({
  menu,
  lang,
  photo,
  onNavigate,
}: {
  menu: NavMenu;
  lang: Lang;
  photo: ResponsivePhoto;
  onNavigate: () => void;
}) {
  const { feature } = menu;
  return (
    <div className="relative m-3 ml-0 min-h-60 overflow-hidden rounded-lg">
      <picture>
        <source type="image/avif" srcSet={photo.avif} sizes="304px" />
        <source type="image/webp" srcSet={photo.webp} sizes="304px" />
        <img
          src={photo.fallback}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: photo.position }}
        />
      </picture>
      {/* Neutral black fade so the copy reads without adding more navy. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 via-50% to-black/5"
      />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-gold-gradient font-mono text-[0.625rem] tracking-[0.2em] uppercase">
          {t(lang, feature.eyebrow)}
        </p>
        <p className="mt-2 text-lg leading-snug font-medium tracking-tight text-white">
          {t(lang, feature.title)}
        </p>
        <Button size="sm" className={cn(goldButton, 'mt-4')} asChild>
          <a {...linkAttrs(feature.route, lang)} onClick={onNavigate}>
            {t(lang, feature.cta)}
            <MoveUpRight className="size-3.5" strokeWidth={1.5} />
          </a>
        </Button>
      </div>
    </div>
  );
}

function LanguageSwitch({
  lang,
  alternates,
  className,
  tone = 'header',
}: {
  lang: Lang;
  alternates?: Partial<Record<Lang, string>>;
  className?: string;
  tone?: 'header' | 'drawer';
}) {
  return (
    <ul
      aria-label={t(lang, 'nav.language')}
      className={cn('items-center gap-2 text-xs tracking-[0.15em]', className)}
    >
      {languages.map((code, i) => {
        const isCurrent = code === lang;
        return (
          <li key={code} className="flex items-center gap-2">
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  'h-3 w-px',
                  tone === 'drawer'
                    ? 'bg-dt-graphite/40'
                    : 'bg-foreground/30 dark:bg-dt-silver/40',
                )}
              />
            )}
            <a
              href={alternates?.[code] ?? routePath('home', code)}
              hrefLang={code}
              lang={code}
              aria-current={isCurrent ? 'true' : undefined}
              className={cn(
                'py-1 uppercase transition-colors',
                tone === 'drawer'
                  ? isCurrent
                    ? 'text-dt-navy font-semibold'
                    : 'text-dt-graphite hover:text-dt-navy'
                  : isCurrent
                    ? 'text-foreground font-semibold dark:text-white'
                    : 'text-foreground/60 hover:text-foreground dark:text-dt-silver dark:hover:text-white',
              )}
            >
              {code}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function MobileMenu({
  open,
  onClose,
  lang,
  alternates,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  alternates?: Partial<Record<Lang, string>>;
}) {
  const [expanded, setExpanded] = useState<MenuKey | null>(null);
  const { realEstatePhone, mortgagePhone } = site.contact;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(lang, 'nav.main')}
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <motion.button
            type="button"
            aria-label={t(lang, 'nav.closeMenu')}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="bg-background ring-foreground/10 absolute inset-y-0 right-0 flex w-[min(24rem,90vw)] flex-col shadow-2xl ring-1"
          >
            <div className="flex items-center justify-between px-6 pt-5">
              <a href={routePath('home', lang)} onClick={onClose}>
                <img
                  src="/logo/dolly-torres-lockup-black.svg"
                  alt={site.name}
                  width={503}
                  height={100}
                  className="h-8 w-auto"
                />
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label={t(lang, 'nav.closeMenu')}
                className="text-dt-navy hover:bg-dt-navy/5 grid size-10 place-items-center rounded-lg transition-colors"
              >
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            <ul className="mt-6 flex-1 overflow-y-auto px-6">
              {navEntries.map((menu) => {
                if (menu.kind === 'link') {
                  return (
                    <li key={menu.key} className="border-dt-silver/60 border-b">
                      <a
                        href={routePath(menu.route, lang)}
                        onClick={onClose}
                        className="text-dt-navy flex w-full items-center justify-between py-4 text-lg font-medium tracking-tight"
                      >
                        {t(lang, menu.label)}
                        <MoveUpRight
                          aria-hidden
                          strokeWidth={1.5}
                          className="text-dt-gold-text size-5"
                        />
                      </a>
                    </li>
                  );
                }
                const isOpen = expanded === menu.key;
                return (
                  <li key={menu.key} className="border-dt-silver/60 border-b">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`mobile-nav-${menu.key}`}
                      onClick={() => setExpanded(isOpen ? null : menu.key)}
                      className="text-dt-navy flex w-full items-center justify-between py-4 text-lg font-medium tracking-tight"
                    >
                      {t(lang, menu.label)}
                      <ChevronDown
                        aria-hidden
                        strokeWidth={1.5}
                        className={cn(
                          'text-dt-gold-text size-5 transition-transform duration-200',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`mobile-nav-${menu.key}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-5 pb-5">
                            {menu.groups.map((group) => (
                              <div key={group.title}>
                                <p className="text-dt-gold-text font-mono text-[0.625rem] tracking-[0.2em] uppercase">
                                  {t(lang, group.title)}
                                </p>
                                <ul
                                  className={cn(
                                    'mt-2',
                                    group.compact
                                      ? 'flex flex-wrap gap-x-5 gap-y-2'
                                      : 'flex flex-col',
                                  )}
                                >
                                  {group.links.map((link) => (
                                    <li key={link.label}>
                                      <a
                                        {...linkAttrs(link.route, lang)}
                                        onClick={onClose}
                                        className={cn(
                                          'text-dt-graphite hover:text-dt-navy block transition-colors',
                                          group.compact ? 'text-sm' : 'py-1.5',
                                        )}
                                      >
                                        {t(lang, link.label)}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            {menu.viewAll && (
                              <a
                                href={routePath(menu.viewAll.route, lang)}
                                onClick={onClose}
                                className="text-dt-gold-text inline-flex items-center gap-1.5 text-sm"
                              >
                                {t(lang, menu.viewAll.label)}
                                <MoveUpRight aria-hidden className="size-3.5" />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <div className="border-dt-silver/60 flex flex-col gap-4 border-t px-6 py-5">
              <Button size="lg" className={cn(goldButton, 'w-full')} asChild>
                <a href={routePath('consultation', lang)} onClick={onClose}>
                  {t(lang, 'nav.cta')}
                </a>
              </Button>
              <div className="flex items-center justify-between gap-4">
                <div className="text-dt-graphite flex flex-col gap-1 text-sm">
                  <a
                    href={realEstatePhone.href}
                    className="hover:text-dt-navy inline-flex items-center gap-2"
                  >
                    <Phone aria-hidden className="text-dt-gold-text size-3.5" />
                    {t(lang, 'contact.realEstate')} {realEstatePhone.display}
                  </a>
                  <a
                    href={mortgagePhone.href}
                    className="hover:text-dt-navy inline-flex items-center gap-2"
                  >
                    <Phone aria-hidden className="text-dt-gold-text size-3.5" />
                    {t(lang, 'contact.mortgage')} {mortgagePhone.display}
                  </a>
                </div>
                <LanguageSwitch
                  lang={lang}
                  alternates={alternates}
                  tone="drawer"
                  className="flex"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Navbar;
