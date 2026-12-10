import Link from 'next/link';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { profile } from '@/content/profile';
import { buttonClass } from '@/components/ui/styles';
import { Container } from '@/components/ui/Container';

export const metadata = {
  title: `Page not found — ${profile.name}`,
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

/** 404 for any unknown route (including /work/<unknown slug>): one glass tile with a way home and the résumé. */
export default function NotFound() {
  return (
    <Container wide className="pt-4 md:pt-6">
      <section aria-labelledby="not-found-title" className="tile mx-auto max-w-[880px] px-6 py-14 text-center sm:px-10 md:py-20">
        <p aria-hidden="true" className="text-rainbow inline-block font-display text-[88px] font-extrabold leading-none tracking-[-0.05em] sm:text-[120px]">
          404
        </p>
        <p className="mt-4 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]">Error 404</p>
        <h1 id="not-found-title" className="mt-3 font-display text-[36px] font-extrabold leading-tight tracking-[-0.03em] text-fg sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-[48ch] text-base text-muted sm:text-lg">
          This page doesn&apos;t exist or has moved. The home page has my work, experience and contact details.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClass('primary', 'lg')}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
            Home
          </Link>
          <a href={profile.resumeUrl} download={profile.resumeFileName} className={buttonClass('secondary', 'lg')}>
            Download résumé
            <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
          </a>
        </div>
      </section>
    </Container>
  );
}
