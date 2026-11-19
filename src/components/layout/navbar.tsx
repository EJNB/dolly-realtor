'use client';

import { Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { isHomePath } from '@/data/routes';
import { site } from '@/data/site';
import { useBannerVisibility } from '@/hooks/use-banner-visibility';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'About', href: '/nosotros/' },
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
];

function Navbar({
  initialBannerVisible = true,
  pathname = '/',
}: {
  initialBannerVisible?: boolean;
  pathname?: string;
}) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const { isBannerVisible } = useBannerVisibility(initialBannerVisible);
  const lastY = useRef(0);
  const isDarkHero = isHomePath(pathname);
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');
  const activeHref = navItems.find((item) => isActive(item.href))?.href;

  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - lastY.current;
    lastY.current = y;
    if (y < 20) {
      setHidden(false);
      setScrolled(false);
    } else if (delta > 3) {
      setHidden(true);
      setScrolled(true);
    } else if (delta < -3) {
      setHidden(false);
    }
  });

  // Close the mobile menu when the route changes.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  // While the menu is open: lock scroll and close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className={cn(
          'text-foreground fixed inset-x-0 top-0 z-50 transition-[margin] duration-300',
          (isDarkHero || scrolled) && 'dark',
          scrolled ? 'mt-4' : isBannerVisible ? 'mt-14' : 'mt-0',
        )}
        animate={{ y: hidden ? '-150%' : '0%' }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
      >
        <div
          className={cn(
            'container transition-[max-width] duration-300',
            scrolled && 'max-w-6xl',
          )}
        >
          <nav
            className={cn(
              'flex items-center gap-6 rounded-xl border transition-all duration-300',
              scrolled
                ? 'bg-dt-navy bg-navy-gradient px-3 py-3 shadow-lg sm:px-5'
                : 'border-transparent bg-transparent py-5 shadow-none',
            )}
          >
            <div className="flex flex-1 items-center">
              <a href="/" className="flex items-center gap-2.5">
                {/* Navy logo on light backgrounds, silver once the header turns dark. */}
                <img
                  src="/logo/dolly-torres-lockup-navy.svg"
                  alt={site.name}
                  width={503}
                  height={100}
                  className="h-10 w-auto dark:hidden"
                />
                <img
                  src="/logo/dolly-torres-lockup-silver.svg"
                  alt={site.name}
                  width={503}
                  height={100}
                  className="hidden h-10 w-auto dark:block"
                />
              </a>
            </div>

            <ul
              className="hidden items-center gap-9 md:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                const highlighted = (hovered ?? activeHref) === item.href;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onMouseEnter={() => setHovered(item.href)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'hover:text-foreground dark:text-dt-silver-bright relative text-sm transition-colors dark:hover:text-white',
                        active ? 'text-foreground' : 'text-foreground/75',
                      )}
                    >
                      {item.label}
                      {highlighted && (
                        <motion.span
                          layoutId="nav-underline"
                          aria-hidden
                          className="bg-foreground dark:bg-dt-silver-bright absolute -bottom-1.5 left-0 h-px w-full"
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 35,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-1 items-center justify-end gap-2">
              <Button
                size="lg"
                className="dark:bg-silver-bright-gradient dark:text-dt-navy hidden md:inline-flex dark:hover:brightness-105"
                asChild
              >
                <a href="/contact">Book Free Consultation</a>
              </Button>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className="text-foreground hover:bg-foreground/5 dark:text-dt-silver-bright grid size-10 place-items-center rounded-lg transition-colors md:hidden"
              >
                <Menu className="size-6" strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] md:hidden"
          >
            <motion.button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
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
              className="bg-background ring-foreground/10 absolute inset-y-0 right-0 flex w-[min(20rem,85vw)] flex-col p-6 shadow-2xl ring-1"
            >
              <div className="flex items-center justify-between">
                <a
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <img
                    src="/logo/dolly-torres-lockup-navy.svg"
                    alt={site.name}
                    width={503}
                    height={100}
                    className="h-8 w-auto"
                  />
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="text-foreground hover:bg-foreground/5 grid size-10 place-items-center rounded-lg transition-colors"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>

              <ul className="mt-8 flex flex-col">
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'hover:text-foreground block border-b py-4 text-lg font-medium tracking-tight transition-colors',
                          active ? 'text-accent' : 'text-foreground/85',
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-8">
                <Button size="lg" className="w-full" asChild>
                  <a href="/contact" onClick={() => setMenuOpen(false)}>
                    Book Free Consultation
                  </a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
