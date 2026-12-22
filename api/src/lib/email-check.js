/**
 * Checks the domain of a submitted email address: not a disposable (10-minute) provider,
 * and able to receive email (it has a mail server in DNS).
 */
import { readFileSync } from 'node:fs';
import { Resolver } from 'node:dns/promises';
import { domainToASCII } from 'node:url';

const disposable = new Set(
  readFileSync(new URL('./disposable-domains.txt', import.meta.url), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean),
);

/** True if the domain, or a domain above it, is on the list (x.mailinator.com counts as mailinator.com). */
export function isDisposable(domain) {
  const parts = domain.split('.');
  for (let i = 0; i < parts.length - 1; i++) if (disposable.has(parts.slice(i).join('.'))) return true;
  return false;
}

const resolver = new Resolver({ timeout: 2000, tries: 2 });

/**
 * @param {string} email
 * @param {(domain: string) => Promise<{ exchange: string }[]>} [lookup]  replaced in tests
 * @returns {Promise<'' | 'disposable email' | 'email domain'>} empty when the address is fine
 */
export async function checkEmailDomain(email, lookup = (d) => resolver.resolveMx(d)) {
  const domain = domainToASCII(email.slice(email.lastIndexOf('@') + 1)).toLowerCase().replace(/\.$/, '');
  if (!domain) return 'email domain';
  if (isDisposable(domain)) return 'disposable email';
  try {
    const mx = await lookup(domain);
    // A single empty exchange ("null MX") means the domain states it takes no email.
    return mx.some((r) => r.exchange && r.exchange !== '.') ? '' : 'email domain';
  } catch (err) {
    // Only a clear "no such domain / no mail server" rejects. A DNS outage must not cost us a real request.
    return ['ENOTFOUND', 'ENODATA', 'EBADNAME'].includes(err?.code) ? 'email domain' : '';
  }
}
