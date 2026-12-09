import { describe, expect, test } from 'vitest';
import { CONTACT_ENDPOINT, mailtoFallback, submitContact, validateContact, type ContactInput } from './contact';

const valid: ContactInput = {
  name: 'Jane Recruiter',
  email: 'jane@example.com',
  message: 'Hello Rahul, I would like to talk about a Data Scientist role.',
  _gotcha: '',
};

type Call = { url: string; init: RequestInit };

/** A no-network fetch stub: records each call and returns (or throws) what it is given. */
function stubFetch(result: { ok: boolean; status: number } | Error) {
  const calls: Call[] = [];
  const impl = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    if (result instanceof Error) throw result;
    return result;
  }) as unknown as typeof fetch;
  return { impl, calls };
}

describe('contact', () => {
  test('validateContact: valid', () => {
    expect(validateContact(valid)).toEqual({});
  });

  test('validateContact: errors', () => {
    const errors = validateContact({ name: '', email: 'a@b', message: 'short' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name']);
  });

  test('validateContact: length limits', () => {
    expect(validateContact({ ...valid, name: 'x'.repeat(101) })).toHaveProperty('name');
    expect(validateContact({ ...valid, name: '   ' })).toHaveProperty('name');
    expect(validateContact({ ...valid, message: 'x'.repeat(5001) })).toHaveProperty('message');
    expect(validateContact({ ...valid, message: 'x'.repeat(5000) })).toEqual({});
  });

  test('submitContact: ok', async () => {
    const { impl, calls } = stubFetch({ ok: true, status: 200 });
    await expect(submitContact(valid, impl)).resolves.toEqual({ ok: true });
    expect(calls).toHaveLength(1);
    const [{ url, init }] = calls;
    expect(url).toBe(CONTACT_ENDPOINT);
    expect(init.method).toBe('POST');
    expect(new Headers(init.headers).get('Accept')).toBe('application/json');
    const body = JSON.parse(String(init.body));
    expect(body).toHaveProperty('_gotcha');
    expect(body).toMatchObject({ name: valid.name, email: valid.email, message: valid.message });
  });

  test('submitContact: non-ok', async () => {
    const { impl } = stubFetch({ ok: false, status: 422 });
    await expect(submitContact(valid, impl)).resolves.toEqual({ ok: false, reason: 'rejected' });
  });

  test('submitContact: network error', async () => {
    const { impl } = stubFetch(new TypeError('Failed to fetch'));
    await expect(submitContact(valid, impl)).resolves.toEqual({ ok: false, reason: 'network' });
  });

  test('mailtoFallback', () => {
    const href = mailtoFallback(valid, 'pyrahulpndt@gmail.com');
    expect(href.startsWith('mailto:pyrahulpndt@gmail.com?subject=')).toBe(true);
    expect(href).toContain(`subject=${encodeURIComponent('Portfolio message from Jane Recruiter')}`);
    expect(href).toContain(`body=${encodeURIComponent(valid.message)}`);
    expect(href).not.toMatch(/\s/);
  });
});
