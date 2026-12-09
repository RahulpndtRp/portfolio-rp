import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { profile } from '@/content/profile';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { ActiveSectionNav } from './ActiveSectionNav';
import { MobileNav } from './MobileNav';

/**
 * Sticky header (v3): name · Work · Experience · Contact · Résumé pill. Below lg the nav moves into the
 * menu, so the bar holds the name, the résumé pill and the menu button. The pill's accessible name is
 * "Download résumé"; it downloads the PDF under its resume file name.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur-md">
      <Container wide className="flex h-16 items-center justify-between gap-2 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
        <Link
          href="/#top"
          className={cn(
            '-mx-1.5 shrink-0 justify-self-start rounded-full px-1.5 py-1 font-display text-base font-bold tracking-tight text-fg hover:text-accent sm:text-lg',
            colorTransition,
            focusRing,
          )}
        >
          {profile.name}
        </Link>

        <ActiveSectionNav className="hidden lg:block" />

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className={cn(
              'inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 text-sm font-bold text-accent-ink hover:bg-accent-strong sm:px-5 sm:text-[15px]',
              colorTransition,
              focusRing,
            )}
          >
            <span className="sr-only">Download </span>Résumé
            <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
          </a>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
