/**
 * POST /api/contact: receives the contact form and the partner form and emails them to the SPIND team
 * through Azure Communication Services Email. Runs as a managed function of the Static Web App.
 *
 * App settings (Azure portal: Static Web App > Settings > Environment variables):
 *   ACS_CONNECTION_STRING  connection string of the Communication Services resource
 *   MAIL_FROM              verified sender, e.g. DoNotReply@mail.example.com
 *   MAIL_TO                recipients, comma separated
 */
import { app } from '@azure/functions';
import { EmailClient } from '@azure/communication-email';
import { parseSubmission, buildEmail } from '../lib/message.js';

// Best-effort limit per visitor IP (per running instance): a few sends per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

let client;
const json = (status, body) => ({ status, jsonBody: body });

app.http('contact', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'contact',
  handler: async (request, context) => {
    const { ACS_CONNECTION_STRING, MAIL_FROM, MAIL_TO } = process.env;
    if (!ACS_CONNECTION_STRING || !MAIL_FROM || !MAIL_TO) {
      context.error('Email is not configured: set ACS_CONNECTION_STRING, MAIL_FROM and MAIL_TO.');
      return json(503, { ok: false, error: 'not configured' });
    }

    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    if (tooMany(ip)) return json(429, { ok: false, error: 'too many requests' });

    let data;
    try {
      data = await request.formData();
    } catch {
      return json(400, { ok: false, error: 'invalid body' });
    }

    const parsed = parseSubmission(data);
    if (!parsed.ok) return json(400, { ok: false, error: parsed.error });
    if (parsed.spam) return json(200, { ok: true });

    let page = '';
    try {
      const ref = new URL(request.headers.get('referer') ?? '');
      page = ref.origin + ref.pathname;
    } catch {}
    const lang = String(data.get('_lang') ?? '').slice(0, 5);
    const mail = buildEmail(parsed.form, parsed.values, { lang, page });

    try {
      client ??= new EmailClient(ACS_CONNECTION_STRING);
      // beginSend returns once Azure has accepted the message; delivery continues in the background.
      await client.beginSend({
        senderAddress: MAIL_FROM,
        recipients: { to: MAIL_TO.split(',').map((a) => ({ address: a.trim() })).filter((r) => r.address) },
        replyTo: [mail.replyTo],
        content: { subject: mail.subject, plainText: mail.plainText, html: mail.html },
      });
      context.log(`Form "${parsed.form}" accepted for delivery.`);
      return json(200, { ok: true });
    } catch (err) {
      // No visitor data in the log, only the reason.
      context.error(`Sending failed: ${err?.code ?? ''} ${err?.message ?? err}`);
      return json(502, { ok: false, error: 'send failed' });
    }
  },
});
