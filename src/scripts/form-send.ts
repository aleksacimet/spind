/**
 * Sends a form to the Azure Function in api/, with the signed token the function gave this page
 * (spam check, see api/src/lib/token.js).
 */
export type SendResult = 'ok' | 'disposable' | 'domain' | 'retry';

export function formSender(endpoint: string | undefined) {
  let token: Promise<string> | undefined;
  const newToken = () => {
    token = fetch(endpoint!, { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((body) => String(body?.token ?? ''))
      .catch(() => '');
  };
  if (endpoint) newToken();

  /** Throws when the form could not be sent for a reason the visitor can't fix. */
  return async (data: FormData): Promise<SendResult> => {
    if (!(await token)) newToken(); // the first request failed: ask again
    data.set('_token', (await token) ?? '');
    const res = await fetch(endpoint!, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (res.ok) {
      newToken(); // each token sends one form
      return 'ok';
    }
    const error = (await res.json().catch(() => null))?.error;
    if (error === 'disposable email') return 'disposable';
    if (error === 'email domain') return 'domain';
    if (error === 'too fast') return 'retry'; // same token, old enough at the next try
    if (error === 'invalid token' || error === 'expired token') {
      newToken();
      return 'retry';
    }
    throw new Error(String(res.status));
  };
}
