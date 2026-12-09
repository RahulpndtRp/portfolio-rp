import Link from 'next/link';
import { Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { ActiveSectionNav } from './ActiveSectionNav';
import { MobileNav } from './MobileNav';

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-bg/80 backdrop-blur">
      <Container className="flex h-full items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/#top"
          className={cn(
            '-mx-1.5 justify-self-start rounded-sm px-1.5 py-1 text-base font-semibold tracking-tight text-fg hover:text-accent',
            colorTransition,
            focusRing,
          )}
        >
          {profile.name}
        </Link>

        <ActiveSectionNav className="hidden md:block" />

        <div className="flex items-center gap-2 justify-self-end">
          <Button href={profile.resumeUrl} download={profile.resumeFileName}>
            <Download aria-hidden="true" className="h-4 w-4" />
            <span>
              <span className="sr-only sm:not-sr-only">Download </span>Resume
            </span>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
