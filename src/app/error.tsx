'use client';

import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { buttonClass } from '@/components/ui/styles';
import { Container } from '@/components/ui/Container';

/**
 * Route error boundary. A client component, so it uses the plain `buttonClass` strings rather than
 * <Button> (whose class merging would add tailwind-merge to every page's JS).
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section aria-labelledby="error-title" className="py-24 md:py-32">
      <Container>
        <div className="mx-auto max-w-[56ch] text-center">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent-2">Error</p>
          <h1 id="error-title" className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg md:text-5xl">
            Something went wrong
          </h1>
          <p className="mt-5 text-base text-muted md:text-lg">This page failed to load. Try again, or go back to the home page.</p>
          {/* Server errors carry a digest that matches the server log entry; the message itself is not shown. */}
          {error.digest ? <p className="mt-3 text-sm text-muted tabular-nums">Reference: {error.digest}</p> : null}
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={reset} className={buttonClass('primary', 'lg')}>
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              Try again
            </button>
            <Link href="/" className={buttonClass('secondary', 'lg')}>
              Home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
