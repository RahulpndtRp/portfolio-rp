'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

type CopyStatus = 'idle' | 'copied' | 'failed';

const STATUS_TEXT: Record<CopyStatus, string> = { idle: '', copied: 'Copied', failed: 'Copy failed' };
const RESET_MS = 2000;
/** A clipboard write that has not settled by now (e.g. a permission prompt left open) counts as failed. */
const TIMEOUT_MS = 3000;

/** Copies the address to the clipboard. Never throws: no clipboard API, a rejection or a timeout shows "Copy failed". */
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: CopyStatus = 'failed';
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        let timeout: ReturnType<typeof setTimeout> | undefined;
        const timedOut = new Promise<never>((_, reject) => {
          timeout = setTimeout(() => reject(new Error('clipboard timeout')), TIMEOUT_MS);
        });
        try {
          await Promise.race([navigator.clipboard.writeText(email), timedOut]);
        } finally {
          clearTimeout(timeout);
        }
        next = 'copied';
      }
    } catch {
      next = 'failed';
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), RESET_MS);
  }

  const Icon = status === 'copied' ? Check : Copy;

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className={cn(
          'inline-flex h-9 items-center gap-1.5 rounded-md border border-line-strong px-2.5 text-sm text-muted hover:border-accent hover:text-fg',
          colorTransition,
          focusRing,
        )}
      >
        <Icon aria-hidden="true" className="h-4 w-4" />
        Copy
      </button>
      <span aria-live="polite" className={cn('text-sm', status === 'failed' ? 'text-red-400' : 'text-accent')}>
        {STATUS_TEXT[status]}
      </span>
    </span>
  );
}
