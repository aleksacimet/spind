/**
 * Turns a submitted website form (contact or partner) into a checked record and an email.
 * Pure functions, no Azure code, so they can be tested on their own.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_FIELD = 300;
const MAX_MESSAGE = 5000;

/** Fields per form, in the order they appear in the email. */
const FORMS = {
  contact: {
    subject: 'SPIND call request',
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'company', label: 'Company', required: true },
      { name: 'email', label: 'Email', required: true },
      { name: 'sites', label: 'Number of sites' },
      { name: 'message', label: 'Message', long: true },
    ],
  },
  partner: {
    subject: 'SPIND partner application',
    fields: [
      { name: 'company', label: 'Company', required: true },
      { name: 'website', label: 'Website' },
      { name: 'name', label: 'Contact person', required: true },
      { name: 'email', label: 'Email', required: true },
      { name: 'countries', label: 'Countries', required: true },
      { name: 'types', label: 'What they offer', required: true, multiple: true },
      { name: 'api', label: 'API' },
      { name: 'message', label: 'Message', long: true },
    ],
  },
};

const clean = (v) => String(v ?? '').replace(/\r\n?/g, '\n').trim();
const oneLine = (v) => clean(v).replace(/\s+/g, ' ');

/**
 * Checks the submitted form.
 * @param {FormData} data
 * @returns {{ ok: true, spam?: boolean, form?: string, values?: Record<string,string> } | { ok: false, error: string }}
 */
export function parseSubmission(data) {
  // Spam trap: people never fill it. Bots that do get a quiet "ok" and nothing is sent.
  if (clean(data.get('_gotcha'))) return { ok: true, spam: true };

  const form = clean(data.get('_form'));
  const def = FORMS[form];
  if (!def) return { ok: false, error: 'unknown form' };

  const values = {};
  for (const f of def.fields) {
    const raw = f.multiple ? data.getAll(f.name).map(oneLine).filter(Boolean).join(', ') : data.get(f.name);
    const v = f.long ? clean(raw) : oneLine(raw);
    if (f.required && !v) return { ok: false, error: `missing ${f.name}` };
    if (v.length > (f.long ? MAX_MESSAGE : MAX_FIELD)) return { ok: false, error: `${f.name} too long` };
    values[f.name] = v;
  }
  if (!EMAIL_RE.test(values.email)) return { ok: false, error: 'invalid email' };
  if (values.sites && !/^[1-9]\d{0,6}$/.test(values.sites)) return { ok: false, error: 'invalid sites' };
  return { ok: true, form, values };
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * Builds the email sent to the SPIND team.
 * @param {string} form  'contact' | 'partner'
 * @param {Record<string,string>} values
 * @param {{ lang?: string, page?: string }} meta
 */
export function buildEmail(form, values, meta = {}) {
  const def = FORMS[form];
  const who = values.company ? `${values.name}, ${values.company}` : values.name;
  const subject = `${def.subject}: ${who}`.slice(0, 200);

  const rows = def.fields.map((f) => [f.label, values[f.name] || '-']);
  const extra = [];
  if (meta.lang) extra.push(['Language', meta.lang]);
  if (meta.page) extra.push(['Sent from', meta.page]);

  const plainText = [
    ...rows.map(([k, v]) => (v.includes('\n') ? `${k}:\n${v}` : `${k}: ${v}`)),
    '',
    ...extra.map(([k, v]) => `${k}: ${v}`),
    '',
    'Reply to this email to answer the sender directly.',
  ].join('\n');

  const tr = ([k, v]) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td>` +
    `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`;
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">` +
    `<h2 style="font-size:18px;margin:0 0 16px">${escapeHtml(def.subject)}</h2>` +
    `<table style="border-collapse:collapse">${rows.map(tr).join('')}</table>` +
    (extra.length ? `<table style="border-collapse:collapse;margin-top:16px;font-size:13px">${extra.map(tr).join('')}</table>` : '') +
    `<p style="margin-top:24px;font-size:13px;color:#666">Reply to this email to answer the sender directly.</p></div>`;

  return { subject, plainText, html, replyTo: { address: values.email, displayName: values.name } };
}
