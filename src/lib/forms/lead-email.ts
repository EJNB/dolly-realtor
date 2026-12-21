// The email Dolly receives for each website lead: a short branded HTML card
// plus a plain-text copy. Labels are in Spanish, the language Dolly reads in;
// choices are shown with the same wording the visitor picked from.
import { site } from '@/data/site';
import { t, type Lang, type UiKey } from '@/i18n';

import type {
  BuyerLead,
  EventLead,
  GeneralLead,
  SellerLead,
} from './lead-schemas';

export type Lead =
  | { kind: 'buyer'; data: BuyerLead }
  | { kind: 'seller'; data: SellerLead }
  | { kind: 'event'; data: EventLead }
  | { kind: 'contact'; data: GeneralLead };

export type LeadMeta = {
  lang: Lang;
  // Page the form was sent from, as an absolute URL.
  pageUrl: string;
  // Service or page key the lead came from (a service's translationKey).
  source?: string;
};

const KIND_LABEL: Record<Lead['kind'], string> = {
  buyer: 'Comprador',
  seller: 'Vendedor',
  event: 'Seminarios y eventos',
  contact: 'Contacto',
};

const es = (key: string) => t('es', key as UiKey);
const choice = (prefix: string, value?: string | null) =>
  value ? es(`${prefix}.${value}`) : undefined;

type Row = [label: string, value: string | undefined];

function rowsFor(lead: Lead): { name: string; rows: Row[] } {
  if (lead.kind === 'contact') {
    const d = lead.data;
    return {
      name: d.name,
      rows: [
        ['Nombre', d.name],
        ['Email', d.email],
        ['Teléfono', d.phone || undefined],
        [
          '¿En qué la puede ayudar Dolly?',
          choice('about.contact.help', d.help),
        ],
        ['Mercado', d.market],
        ['Mensaje', d.message],
      ],
    };
  }
  const d = lead.data;
  const name = `${d.firstName} ${d.lastName}`;
  const contact: Row[] = [
    ['Nombre', name],
    ['Email', d.email],
    ['Teléfono', d.phone],
  ];
  if (lead.kind === 'buyer') {
    const b = lead.data;
    return {
      name,
      rows: [
        ...contact,
        ['Ciudad o zona', b.area],
        ['Precio aproximado', choice('leadForm.priceRange', b.priceRange)],
        ['Tipo de propiedad', choice('leadForm.propertyType', b.propertyType)],
        ['¿Cuándo piensa comprar?', choice('leadForm.timeline', b.timeline)],
        ['¿Tiene preaprobación?', choice('leadForm.yesNo', b.preApproved)],
        ['Comentarios', b.message],
      ],
    };
  }
  if (lead.kind === 'seller') {
    const s = lead.data;
    const place = [s.city, choice('leadForm.state', s.state), s.zip]
      .filter(Boolean)
      .join(', ');
    return {
      name,
      rows: [
        ...contact,
        ['Dirección de la propiedad', s.address],
        ['Ciudad, estado y código postal', place || undefined],
        ['¿Cuándo piensa vender?', choice('leadForm.timeline', s.timeline)],
        ['¿Quién vive en la casa?', choice('leadForm.occupancy', s.occupancy)],
        ['Comentarios', s.message],
      ],
    };
  }
  const e = lead.data;
  return {
    name,
    rows: [
      ...contact,
      ['Le interesa', choice('eventForm.interest', e.interest)],
      ['Cómo prefiere asistir', choice('eventForm.attendance', e.attendance)],
      ['Comentarios', e.message],
    ],
  };
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function leadEmail(lead: Lead, meta: LeadMeta) {
  const { name, rows } = rowsFor(lead);
  const kind = KIND_LABEL[lead.kind];
  const sentAt = new Date().toLocaleString('es-US', {
    timeZone: 'America/New_York',
    dateStyle: 'long',
    timeStyle: 'short',
  });
  const details: Row[] = [
    ['Idioma del sitio', meta.lang === 'es' ? 'Español' : 'Inglés'],
    ['Página', meta.pageUrl],
    ['Servicio', meta.source],
    ['Acepta mensajes de texto (SMS)', lead.data.smsConsent ? 'Sí' : 'No'],
    ['Recibido', `${sentAt} (hora de Florida)`],
  ];
  const filled = (list: Row[]) =>
    list.filter((row): row is [string, string] => Boolean(row[1]));

  const subject = `Nuevo contacto del sitio web (${kind}): ${name}`;

  const rowHtml = ([label, value]: [string, string]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #ece6d6;width:38%;vertical-align:top;color:#6a717a;font-size:13px;">${escapeHtml(label)}</td>
          <td style="padding:10px 0 10px 16px;border-bottom:1px solid #ece6d6;vertical-align:top;color:#001f3f;font-size:15px;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`;

  const html = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px 12px;background:#faf6ec;font-family:Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #ece6d6;">
      <tr>
        <td style="background:#001f3f;padding:28px 32px;">
          <div style="color:#e0bd6e;font-size:11px;letter-spacing:3px;text-transform:uppercase;">${escapeHtml(site.name)} · Sitio web</div>
          <div style="color:#ffffff;font-size:22px;margin-top:10px;">Nuevo contacto: ${escapeHtml(kind)}</div>
          <div style="color:#c9ced4;font-size:15px;margin-top:6px;">${escapeHtml(name)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filled(rows).map(rowHtml).join('')}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 32px 28px;">
          <div style="color:#9c7424;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin-bottom:4px;">Detalles</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filled(details).map(rowHtml).join('')}
          </table>
          <p style="color:#6a717a;font-size:13px;margin:20px 0 0;">Responde a este correo para escribirle directamente a ${escapeHtml(name)}.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `Nuevo contacto del sitio web: ${kind}`,
    '',
    ...filled(rows).map(([label, value]) => `${label}: ${value}`),
    '',
    ...filled(details).map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  return { subject, html, text, replyTo: { address: lead.data.email, name } };
}
