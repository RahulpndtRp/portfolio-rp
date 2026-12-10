'use client';

import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { buttonClass } from '@/components/ui/styles';
import { Container } from '@/components/ui/Container';

/**
 * Route error boundary, as one glass tile. A client component, so it uses the plain `buttonClass` strings
 * rather than <Button> (whose class merging would add tailwind-merge to every page's JS).
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container wide className="pt-4 md:pt-6">
      <section aria-labelledby="error-title" className="tile mx-auto max-w-[880px] px-6 py-14 text-center sm:px-10 md:py-20">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]">Error</p>
        <h1 id="error-title" className="mt-3 font-display text-[36px] font-extrabold leading-tight tracking-[-0.03em] text-fg sm:text-5xl">
          Something went <span className="text-rainbow">wrong</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[48ch] text-base text-muted sm:text-lg">This page failed to load. Try again, or go back to the home page.</p>
        {/* Server errors carry a digest that matches the server log entry; the message itself is not shown. */}
        {error.digest ? <p className="mt-3 font-mono text-sm text-muted">Reference: {error.digest}</p> : null}
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonClass('primary', 'lg')}>
            <RotateCcw aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
            Try again
          </button>
          <Link href="/" className={buttonClass('secondary', 'lg')}>
            Home
          </Link>
        </div>
      </section>
    </Container>
  );
}
