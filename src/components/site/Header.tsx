import Link from 'next/link';
import { Download, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { ActiveSectionNav } from './ActiveSectionNav';
import { MobileNav } from './MobileNav';
import { navHref } from './nav';

/**
 * Sticky header (spec v2 §5). Contact and Download Resume are one tap away on every
 * viewport: below lg as a mail icon button and a "Resume" button (accessible name
 * "Download Resume"), from lg as text buttons beside the nav. The contact control is
 * named "Contact me" so it never shares a name with the nav's "Contact" link.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-bg/95">
      <Container className="flex h-full items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
        <Link
          href="/#top"
          className={cn(
            '-mx-1.5 shrink-0 justify-self-start rounded-sm px-1.5 py-1 font-display text-base font-semibold tracking-tight text-fg hover:text-accent sm:text-lg',
            colorTransition,
            focusRing,
          )}
        >
          {profile.name}
        </Link>

        <ActiveSectionNav className="hidden lg:block" />

        <div className="flex items-center gap-1.5 justify-self-end sm:gap-2">
          <Link
            href={navHref('contact')}
            aria-label="Contact me"
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-fg hover:border-accent lg:hidden',
              colorTransition,
              focusRing,
            )}
          >
            <Mail aria-hidden="true" className="h-5 w-5" />
          </Link>
          <Button href={navHref('contact')} variant="secondary" className="hidden whitespace-nowrap lg:inline-flex">
            Contact me
          </Button>
          <Button href={profile.resumeUrl} download={profile.resumeFileName} className="h-11 whitespace-nowrap px-3 sm:px-4 lg:h-10">
            <Download aria-hidden="true" className="h-4 w-4" />
            <span>
              {/* not-sr-only resets white-space to normal, so restore nowrap or "Download" wraps at lg. */}
              <span className="sr-only lg:not-sr-only lg:whitespace-nowrap">Download </span>Resume
            </span>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
