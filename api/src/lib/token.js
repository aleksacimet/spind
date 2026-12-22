/**
 * Signed form token. The page asks for one when it loads and sends it back with the form, so a submission must come
 * from a loaded page, not faster than a person can fill it in, and each token sends one form.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const MIN_AGE_MS = 4000;
export const MAX_AGE_MS = 24 * 60 * 60 * 1000;

const sign = (secret, body) => {
  // Key derived from a setting the site already has, so no extra Azure setting is needed.
  const key = createHmac('sha256', secret).update('spind-form-token-v1').digest();
  return createHmac('sha256', key).update(body).digest('base64url');
};

export function issueToken(secret, now = Date.now()) {
  const body = `${now}.${randomBytes(12).toString('base64url')}`;
  return `${body}.${sign(secret, body)}`;
}

/** @returns {'' | 'invalid token' | 'expired token' | 'too fast'} empty when the token is fine */
export function checkToken(secret, token, now = Date.now()) {
  const [time, nonce, sig, ...rest] = String(token ?? '').split('.');
  if (!time || !nonce || !sig || rest.length) return 'invalid token';
  const given = Buffer.from(sig);
  const expected = Buffer.from(sign(secret, `${time}.${nonce}`));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return 'invalid token';
  const age = now - Number(time);
  if (age > MAX_AGE_MS) return 'expired token';
  if (age < MIN_AGE_MS) return 'too fast';
  return '';
}

// Used tokens, per running instance (best effort, like the IP limit).
const used = new Map();
/** Claims a token for sending. False if it was already used. */
export function claimToken(token, now = Date.now()) {
  if (used.has(token)) return false;
  if (used.size > 5000) for (const [t, at] of used) if (now - at > MAX_AGE_MS) used.delete(t);
  used.set(token, now);
  return true;
}
/** Gives the token back when sending failed, so the visitor can try again. */
export const releaseToken = (token) => used.delete(token);
