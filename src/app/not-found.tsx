import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { buttonClass } from '@/components/ui/styles';
import { Container } from '@/components/ui/Container';

export const metadata = {
  title: `Page not found — ${profile.name}`,
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

/** 404 for any unknown route (including /work/<unknown slug>): a way home and the resume. */
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="py-24 md:py-32">
      <Container>
        <div className="mx-auto max-w-[56ch] text-center">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent-2">Error 404</p>
          <h1 id="not-found-title" className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg md:text-5xl">
            Page not found
          </h1>
          <p className="mt-5 text-base text-muted md:text-lg">
            This page doesn&apos;t exist or has moved. The home page has my work, experience and contact details.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className={buttonClass('primary', 'lg')}>
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Home
            </Link>
            <a href={profile.resumeUrl} download={profile.resumeFileName} className={buttonClass('secondary', 'lg')}>
              <Download aria-hidden="true" className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
