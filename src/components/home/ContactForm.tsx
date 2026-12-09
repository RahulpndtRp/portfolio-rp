'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { CheckCircle2, CircleAlert } from 'lucide-react';
import { buttonClass, colorTransition, focusRing } from '@/components/ui/styles';
import {
  mailtoFallback,
  readHoneypot,
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from '@/lib/contact';
import { clsx } from 'clsx';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const FIELDS: ContactField[] = ['name', 'email', 'message'];
type Values = Omit<ContactInput, '_gotcha'>;
const EMPTY: Values = { name: '', email: '', message: '' };

const fieldId = (f: ContactField) => `contact-${f}`;
const errorId = (f: ContactField) => `contact-${f}-error`;

const labelClass = 'block text-sm font-medium text-fg';
// Field edges use line-strong: >= 3:1 against the field fill (bg) and the glass tile around it, WCAG 1.4.11.
const controlClass = clsx(
  'mt-2 block w-full rounded-2xl border border-line-strong bg-bg px-4 py-3 text-base text-fg placeholder:text-muted/70',
  'hover:border-muted aria-[invalid=true]:border-red-300',
  colorTransition,
  focusRing,
);

/**
 * Explicit states: idle -> submitting -> success | error. A failed send keeps the fields
 * and offers a prefilled mailto link, so a message is never silently lost.
 */
export function ContactForm({ email, labelledBy }: { email: string; labelledBy: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const fallbackLink = useRef<HTMLAnchorElement>(null);

  const submitting = status === 'submitting';

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const key = e.target.name as ContactField;
    setValues((v) => ({ ...v, [key]: e.target.value }));
    // A new message is being written: the previous thank-you no longer applies.
    if (status === 'success') setStatus('idle');
    // Validation runs on submit; editing a field clears only that field's stale error.
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const found = validateContact(values);
    // Commit the errors before focusing, so the field is announced with its aria-describedby message.
    flushSync(() => setErrors(found));
    const firstInvalid = FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      (e.currentTarget.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    // The honeypot is read from the DOM, not React state: a bot that sets input values directly
    // fires no change event, so state would still say "empty".
    const _gotcha = readHoneypot(new FormData(e.currentTarget));
    setStatus('submitting');
    const result = await submitContact({ ...values, _gotcha });
    if (result.ok) {
      setValues(EMPTY);
      setStatus('success');
    } else {
      flushSync(() => setStatus('error'));
      // Focus was on the submit button; take it to the way out instead of leaving it there.
      fallbackLink.current?.focus();
    }
  }

  const describedBy = (f: ContactField) => (errors[f] ? errorId(f) : undefined);
  const fieldError = (f: ContactField) =>
    errors[f] ? (
      <p id={errorId(f)} className="mt-2 text-sm text-red-300">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={labelledBy} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId('name')} className={labelClass}>
            Name
          </label>
          <input
            id={fieldId('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            readOnly={submitting}
            onChange={onChange}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('name')}
            className={controlClass}
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor={fieldId('email')} className={labelClass}>
            Email
          </label>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            readOnly={submitting}
            onChange={onChange}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email')}
            className={controlClass}
          />
          {fieldError('email')}
        </div>
      </div>

      <div>
        <label htmlFor={fieldId('message')} className={labelClass}>
          Message
        </label>
        <textarea
          id={fieldId('message')}
          name="message"
          rows={6}
          required
          value={values.message}
          readOnly={submitting}
          onChange={onChange}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('message')}
          className={clsx(controlClass, 'min-h-[9rem] resize-y')}
        />
        {fieldError('message')}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped by Formspree. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input
          id="contact-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* aria-disabled, not disabled: a disabled button drops keyboard focus to <body> mid-send.
            The `if (submitting) return` guard in onSubmit blocks double submits. */}
        <button
          type="submit"
          aria-disabled={submitting || undefined}
          className={clsx(
            buttonClass('primary', 'lg'),
            // While sending, hover keeps the resting look so the button does not look clickable.
            'aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:brightness-100 sm:shrink-0',
          )}
        >
          {submitting ? 'Sending…' : 'Send message'}
        </button>

        <div role="status" aria-live="polite" className="text-sm md:text-base">
          {status === 'success' ? (
            <p className="flex items-start gap-2 text-fg">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>Thanks — your message was sent. I&apos;ll reply by email.</span>
            </p>
          ) : null}
          {status === 'error' ? (
            <p className="flex items-start gap-2 text-fg">
              <CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
              <span>
                Message not sent.{' '}
                <a
                  ref={fallbackLink}
                  href={mailtoFallback(values, email)}
                  className={clsx('rounded-sm font-medium text-accent underline underline-offset-4 hover:text-accent-strong', colorTransition, focusRing)}
                >
                  Email me instead
                </a>
              </span>
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
