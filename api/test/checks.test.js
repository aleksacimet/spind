import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEmailDomain } from '../src/lib/email-check.js';
import { issueToken, checkToken, claimToken, releaseToken, MIN_AGE_MS, MAX_AGE_MS } from '../src/lib/token.js';

const mx = async () => [{ exchange: 'mail.example.com' }];
const fail = (code) => async () => { throw Object.assign(new Error(code), { code }); };

test('disposable domains and their subdomains are rejected', async () => {
  assert.equal(await checkEmailDomain('a@mailinator.com', mx), 'disposable email');
  assert.equal(await checkEmailDomain('a@X.Mailinator.com', mx), 'disposable email');
});
test('ordinary addresses pass, free providers included', async () => {
  for (const d of ['gmail.com', 'gmx.de', 'web.de', 't-online.de', 'example.com', 'müller.de'])
    assert.equal(await checkEmailDomain(`a@${d}`, mx), '', d);
});
test('domains without a mail server are rejected, a DNS outage is not', async () => {
  assert.equal(await checkEmailDomain('a@example.com', fail('ENOTFOUND')), 'email domain');
  assert.equal(await checkEmailDomain('a@example.com', fail('ENODATA')), 'email domain');
  assert.equal(await checkEmailDomain('a@example.com', async () => [{ exchange: '' }]), 'email domain');
  assert.equal(await checkEmailDomain('a@example.com', fail('ETIMEOUT')), '');
});
test('token: age, signature and single use', () => {
  const t = issueToken('secret', 1000);
  assert.equal(checkToken('secret', t, 1000 + MIN_AGE_MS), '');
  assert.equal(checkToken('secret', t, 1500), 'too fast');
  assert.equal(checkToken('secret', t, 1001 + MAX_AGE_MS), 'expired token');
  assert.equal(checkToken('other', t, 9000), 'invalid token');
  assert.equal(checkToken('secret', t.replace('1000', '1001'), 9000), 'invalid token');
  assert.equal(checkToken('secret', '', 9000), 'invalid token');
  assert.equal(claimToken(t), true);
  assert.equal(claimToken(t), false);
  releaseToken(t);
  assert.equal(claimToken(t), true);
});
