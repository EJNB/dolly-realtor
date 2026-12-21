// Server side of the website forms: validates each lead again and emails it
// to Dolly (site.contact.email) through ZeptoMail, Zoho's email API.
import { ActionError, defineAction } from 'astro:actions';
import { ZEPTOMAIL_FROM, ZEPTOMAIL_TOKEN } from 'astro:env/server';
import { z } from 'astro/zod';

import { site } from '@/data/site';
import { leadEmail, type Lead } from '@/lib/forms/lead-email';
import {
  buyerLeadSchema,
  eventLeadSchema,
  generalLeadSchema,
  sellerLeadSchema,
} from '@/lib/forms/lead-schemas';

const ZEPTOMAIL_URL = 'https://cpaas.zoho.com/v1.1/email';

const meta = {
  lang: z.enum(['es', 'en']),
  // Path of the page the form was sent from.
  page: z.string().trim().max(300).startsWith('/'),
  source: z.string().trim().max(80).optional(),
};

const leadInput = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('buyer'), data: buyerLeadSchema, ...meta }),
  z.object({ kind: z.literal('seller'), data: sellerLeadSchema, ...meta }),
  z.object({ kind: z.literal('event'), data: eventLeadSchema, ...meta }),
  z.object({ kind: z.literal('contact'), data: generalLeadSchema, ...meta }),
]);

export const server = {
  sendLead: defineAction({
    input: leadInput,
    handler: async (input, context) => {
      if (!ZEPTOMAIL_TOKEN) {
        console.error('[sendLead] ZEPTOMAIL_TOKEN is not set; lead not sent.');
        throw new ActionError({ code: 'INTERNAL_SERVER_ERROR' });
      }

      const { kind, data, lang, page, source } = input;
      const email = leadEmail({ kind, data } as Lead, {
        lang,
        source,
        pageUrl: new URL(page, context.url.origin).href,
      });

      const response = await fetch(ZEPTOMAIL_URL, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: ZEPTOMAIL_TOKEN,
        },
        body: JSON.stringify({
          from: { address: ZEPTOMAIL_FROM, name: `Sitio web de ${site.name}` },
          to: [
            {
              email_address: {
                address: site.contact.email,
                name: site.name,
              },
            },
          ],
          reply_to: [email.replyTo],
          subject: email.subject,
          htmlbody: email.html,
          textbody: email.text,
        }),
      });

      if (!response.ok) {
        console.error(
          `[sendLead] ZeptoMail answered ${response.status}:`,
          await response.text(),
        );
        throw new ActionError({ code: 'INTERNAL_SERVER_ERROR' });
      }
      return { sent: true };
    },
  }),
};
