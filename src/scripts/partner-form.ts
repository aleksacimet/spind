/**
 * Partner application form (/partners): client-side validation, then POST to PUBLIC_FORM_ENDPOINT
 * (the Azure Function in api/, which answers with JSON) or fall back to a mailto: link with the application filled in.
 */
import { formSender } from './form-send';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initPartnerForm() {
  const form = document.querySelector<HTMLFormElement>('[data-partner-form]');
  if (!form) return;
  const msg = form.dataset;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const submitHTML = submit.innerHTML;
  const send = formSender(msg.endpoint?.trim());
  const typesGroup = form.querySelector<HTMLFieldSetElement>('#pf-types')!;
  const typesErr = document.getElementById('pf-types-err')!;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
  const labelOf = (el: Element | null) => el?.firstChild?.textContent?.trim() ?? '';

  function setError(input: HTMLInputElement | HTMLTextAreaElement, text: string) {
    const err = document.getElementById(`${input.id}-err`);
    if (text) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    if (err) err.textContent = text;
  }
  function check(input: HTMLInputElement | HTMLTextAreaElement): string {
    const v = input.value.trim();
    if (input.required && !v) return msg.msgRequired!;
    if (input.name === 'email' && v && !EMAIL_RE.test(v)) return msg.msgEmail!;
    return '';
  }
  const checkedTypes = () => [...form.querySelectorAll<HTMLInputElement>('input[name="types"]:checked')].map((i) => i.value);
  function checkTypes(): boolean {
    const ok = checkedTypes().length > 0;
    if (ok) typesGroup.removeAttribute('aria-invalid');
    else typesGroup.setAttribute('aria-invalid', 'true');
    typesErr.textContent = ok ? '' : msg.msgTypes!;
    return ok;
  }

  const validated = ['company', 'name', 'email', 'countries'].map(field);
  validated.forEach((input) => {
    input.addEventListener('blur', () => { if (input.value.trim()) setError(input, check(input)); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid')) setError(input, check(input)); });
  });
  typesGroup.addEventListener('change', () => { if (typesGroup.getAttribute('aria-invalid')) checkTypes(); });

  function setStatus(text: string, kind: '' | 'ok' | 'error' = '') {
    status.textContent = text;
    status.classList.toggle('is-ok', kind === 'ok');
    status.classList.toggle('is-error', kind === 'error');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let firstInvalid: HTMLElement | null = null;
    for (const input of validated) {
      const err = check(input);
      setError(input, err);
      if (err && !firstInvalid) firstInvalid = input;
    }
    if (!checkTypes() && !firstInvalid) firstInvalid = typesGroup.querySelector('input');
    if (firstInvalid) {
      setStatus(msg.msgSummary!, 'error');
      firstInvalid.focus();
      return;
    }
    if (field('_gotcha').value) return; // bot

    const data = new FormData(form);
    data.delete('_gotcha');
    const endpoint = msg.endpoint?.trim();

    if (!endpoint) {
      const line = (id: string, value: FormDataEntryValue | string | null) =>
        `${labelOf(form.querySelector(`label[for="${id}"]`))}: ${value || '-'}`;
      const lines = [
        line('pf-company', data.get('company')),
        line('pf-website', data.get('website')),
        line('pf-name', data.get('name')),
        line('pf-email', data.get('email')),
        line('pf-countries', data.get('countries')),
        `${labelOf(typesGroup.querySelector('legend'))}: ${checkedTypes().join(', ')}`,
        `${labelOf(form.querySelectorAll('legend')[1])} ${data.get('api')}`,
        '',
        String(data.get('message') || ''),
      ];
      setStatus(msg.msgMailto!, 'ok');
      window.location.href = `${msg.mailto}&body=${encodeURIComponent(lines.join('\n'))}`;
      return;
    }

    submit.disabled = true;
    submit.textContent = msg.msgSending!;
    setStatus('');
    try {
      const result = await send(data);
      if (result === 'disposable' || result === 'domain') {
        const email = field('email');
        setError(email, result === 'disposable' ? msg.msgDisposable! : msg.msgDomain!);
        setStatus(msg.msgEmailHelp!, 'error');
        email.focus();
        return;
      }
      if (result === 'retry') {
        setStatus(msg.msgRetry!, 'error');
        return;
      }
      form.reset();
      setStatus(msg.msgSuccess!, 'ok');
      document.dispatchEvent(new CustomEvent('spind:sent'));
    } catch {
      setStatus(msg.msgFailure!, 'error');
    } finally {
      submit.disabled = false;
      submit.innerHTML = submitHTML;
    }
  });
}
