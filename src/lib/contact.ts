// Contact form logic: validation, Formspree submission and the mailto fallback.
// Pure functions (no React) so they are unit-tested in vitest's node environment.

export const CONTACT_ENDPOINT = 'https://formspree.io/f/xrbkgagq';

export type ContactInput = { name: string; email: string; message: string; _gotcha?: string };

export type ContactField = 'name' | 'email' | 'message';

export type ContactErrors = Partial<Record<ContactField, string>>;

export type SubmitResult = { ok: true } | { ok: false; reason: 'rejected' | 'network' };

export const NAME_MAX = 100;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns one message per invalid field; `{}` means the input can be sent. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length > NAME_MAX) errors.name = `Please use at most ${NAME_MAX} characters for your name.`;

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address, like name@example.com.';

  if (!message) errors.message = 'Please enter a message.';
  else if (message.length < MESSAGE_MIN) errors.message = `Please use at least ${MESSAGE_MIN} characters for your message.`;
  else if (message.length > MESSAGE_MAX) errors.message = `Please use at most ${MESSAGE_MAX} characters for your message.`;

  return errors;
}

/**
 * Posts the message to Formspree as JSON. Never throws: a non-2xx response is `rejected`,
 * a failed request (offline, blocked, CORS) is `network`. The honeypot is always sent;
 * Formspree discards submissions where it is filled.
 */
export async function submitContact(input: ContactInput, fetchImpl: typeof fetch = fetch): Promise<SubmitResult> {
  try {
    const res = await fetchImpl(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: input.name.trim(),
        email: input.email.trim(),
        message: input.message.trim(),
        _gotcha: input._gotcha ?? '',
      }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: 'rejected' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}

/** Longest `mailto:` href built: some browsers and mail clients cut off or refuse longer URLs. */
export const MAILTO_MAX = 2000;
const SHORTENED_NOTE = '\n\n[Shortened: the full message is still in the form on the site.]';

/**
 * A `mailto:` link with the visitor's message prefilled, for when the form cannot send it. A message too
 * long for a URL is cut (never mid-character) and ends with a note; the form keeps the full text.
 */
export function mailtoFallback(input: ContactInput, to: string): string {
  const name = input.name.trim();
  const subject = name ? `Portfolio message from ${name}` : 'Portfolio message';
  const head = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=`;
  const fits = (body: string) => head.length + encodeURIComponent(body).length <= MAILTO_MAX;
  if (fits(input.message)) return head + encodeURIComponent(input.message);

  // Whole code points only (an emoji is two UTF-16 units); binary search the longest prefix that fits.
  const chars = Array.from(input.message);
  let lo = 0;
  let hi = chars.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (fits(chars.slice(0, mid).join('') + SHORTENED_NOTE)) lo = mid;
    else hi = mid - 1;
  }
  return head + encodeURIComponent(chars.slice(0, lo).join('').trimEnd() + SHORTENED_NOTE);
}

/** The honeypot as submitted (read from the form's DOM fields, which is what a bot fills). */
export function readHoneypot(data: FormData): string {
  const value = data.get('_gotcha');
  return typeof value === 'string' ? value : '';
}
