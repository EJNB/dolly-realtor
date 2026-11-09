'use client';

import { MapPin } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

import { type Office, site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Zoomed out to state level so visitors see where each office is.
const MAP_ZOOM = 6;

// Verdict's "Our offices": one map card per office, address only.
function ContactOffices({ lang }: { lang: Lang }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section-padding bg-card">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-dt-navy text-4xl leading-[1.05] font-light tracking-tight md:text-5xl lg:text-6xl">
              {t(lang, 'contactPage.offices.title')}
            </h2>
            <p className="text-dt-graphite mt-6 text-base md:text-lg">
              {t(lang, 'contactPage.offices.description')}
            </p>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10%' }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-14 md:mt-16 md:grid-cols-2 md:gap-5 lg:mt-20"
          >
            {site.contact.offices.map((office) => (
              <OfficeCard key={office.key} lang={lang} office={office} />
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}

function OfficeCard({ lang, office }: { lang: Lang; office: Office }) {
  // Pinned to the exact coordinates of Dolly's Google Maps link for this office.
  const { lat, lng } = office.coordinates;
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=${MAP_ZOOM}&output=embed`;

  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      <div className="ring-dt-navy/10 relative aspect-[4/5] overflow-hidden rounded-xl ring-1">
        <iframe
          src={mapSrc}
          title={t(lang, 'contactPage.offices.mapTitle').replace(
            '{city}',
            office.city,
          )}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full saturate-50"
        />
        <div
          aria-hidden
          className="bg-dt-gold/15 pointer-events-none absolute inset-0 mix-blend-multiply"
        />
        <div className="bg-dt-ivory/85 ring-dt-gold/30 pointer-events-none absolute inset-x-6 bottom-6 rounded-lg px-5 py-4 text-center shadow-sm ring-1 backdrop-blur-md">
          <div className="text-dt-navy text-xl leading-tight font-light tracking-tight md:text-2xl">
            {office.city}
          </div>
          <div className="text-dt-gold-text mt-1 font-mono text-[0.625rem] tracking-[0.25em] uppercase">
            {t(lang, `contactPage.offices.state.${office.key}` as UiKey)}
          </div>
        </div>
      </div>

      <div className="border-dt-gold/40 mt-6 border-t pt-5">
        <div className="text-dt-graphite font-mono text-[0.625rem] tracking-[0.25em] uppercase">
          {t(lang, 'contactPage.offices.address')}
        </div>
        <address className="mt-3 text-base leading-snug not-italic">
          <a
            href={office.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="text-dt-navy hover:text-dt-gold-text inline-flex items-start gap-2.5 transition-colors"
          >
            <MapPin
              aria-hidden
              className="text-dt-gold-text mt-1 size-4 shrink-0"
            />
            <span>
              {office.street}
              <br />
              {`${office.city}, ${office.state} ${office.zip}`}
            </span>
            <span className="sr-only">({t(lang, 'a11y.opensInNewTab')})</span>
          </a>
        </address>
      </div>
    </motion.li>
  );
}

export default ContactOffices;
