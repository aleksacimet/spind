/**
 * POST /api/contact: receives the contact form and the partner form and emails them to the SPIND team
 * through Azure Communication Services Email. Runs as a managed function of the Static Web App.
 * GET /api/contact: gives the page the signed token it has to send back with the form (see lib/token.js).
 *
 * App settings (Azure portal: Static Web App > Settings > Environment variables):
 *   ACS_CONNECTION_STRING  connection string of the Communication Services resource
 *   MAIL_FROM              verified sender, e.g. DoNotReply@mail.example.com
 *   MAIL_TO                recipients, comma separated
 */
import { app } from '@azure/functions';
import { EmailClient } from '@azure/communication-email';
import { parseSubmission, buildEmail } from '../lib/message.js';
import { checkEmailDomain } from '../lib/email-check.js';
import { issueToken, checkToken, claimToken, releaseToken } from '../lib/token.js';

// Best-effort limits per visitor IP (per running instance and 10 minutes): attempts, so a typo can be corrected, and sends.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 20;
const MAX_SENDS = 5;
const hits = new Map();
function tooMany(key, max) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

let client;
const json = (status, body) => ({ status, jsonBody: body });

app.http('contact', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'contact',
  handler: async (request, context) => {
    const { ACS_CONNECTION_STRING, MAIL_FROM, MAIL_TO } = process.env;
    if (!ACS_CONNECTION_STRING || !MAIL_FROM || !MAIL_TO) {
      context.error('Email is not configured: set ACS_CONNECTION_STRING, MAIL_FROM and MAIL_TO.');
      return json(503, { ok: false, error: 'not configured' });
    }

    if (request.method === 'GET') {
      return { status: 200, headers: { 'Cache-Control': 'no-store' }, jsonBody: { token: issueToken(ACS_CONNECTION_STRING) } };
    }

    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    if (tooMany(`try ${ip}`, MAX_ATTEMPTS)) return json(429, { ok: false, error: 'too many requests' });

    let data;
    try {
      data = await request.formData();
    } catch {
      return json(400, { ok: false, error: 'invalid body' });
    }

    const parsed = parseSubmission(data);
    if (!parsed.ok) return json(400, { ok: false, error: parsed.error });
    if (parsed.spam) return json(200, { ok: true });

    const token = String(data.get('_token') ?? '');
    const tokenError = checkToken(ACS_CONNECTION_STRING, token);
    if (tokenError) return json(400, { ok: false, error: tokenError });

    const emailError = await checkEmailDomain(parsed.values.email);
    if (emailError) return json(400, { ok: false, error: emailError });

    if (tooMany(`send ${ip}`, MAX_SENDS)) return json(429, { ok: false, error: 'too many requests' });
    if (!claimToken(token)) return json(400, { ok: false, error: 'invalid token' });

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
      releaseToken(token);
      // No visitor data in the log, only the reason.
      context.error(`Sending failed: ${err?.code ?? ''} ${err?.message ?? err}`);
      return json(502, { ok: false, error: 'send failed' });
    }
  },
});
