import type { ReactNode } from 'react';
import { Download, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { Year } from './Year';

const linkClass = cn('text-muted hover:text-fg', colorTransition, focusRing);

function IconLink({ href, label, external, children }: { href: string; label: string; external?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={external ? `${label} (opens in a new tab)` : label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn('inline-flex h-11 w-11 items-center justify-center rounded-md border border-line hover:border-line-strong', linkClass)}
    >
      {children}
    </a>
  );
}

/** Name + display title, icon links, the resume download and ©; centered and stacked on mobile. */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-10 md:py-12">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-fg">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.title}</p>
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <ul role="list" className="flex items-center gap-2" aria-label="Profiles and email">
              <li>
                <IconLink href={profile.links.linkedin} label="LinkedIn" external>
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </IconLink>
              </li>
              <li>
                <IconLink href={profile.links.github} label="GitHub" external>
                  <GitHubIcon className="h-[18px] w-[18px]" />
                </IconLink>
              </li>
              <li>
                <IconLink href={`mailto:${profile.email}`} label={`Email ${profile.email}`}>
                  <Mail aria-hidden="true" className="h-[18px] w-[18px]" />
                </IconLink>
              </li>
            </ul>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className={cn('inline-flex h-11 items-center gap-2 rounded-sm text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent', colorTransition, focusRing)}
            >
              <Download aria-hidden="true" className="h-4 w-4 text-accent" />
              Download resume
            </a>
          </div>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-center text-sm text-muted sm:text-left">
          © <Year buildYear={new Date().getFullYear()} /> {profile.name}
        </p>
      </Container>
    </footer>
  );
}
