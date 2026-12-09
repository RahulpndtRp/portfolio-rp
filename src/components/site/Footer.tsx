import type { ReactNode } from 'react';
import { ArrowDown, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { Year } from './Year';

function IconLink({ href, label, external, children }: { href: string; label: string; external?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      aria-label={external ? `${label} (opens in a new tab)` : label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white/[0.06] text-fg hover:border-accent hover:text-accent',
        colorTransition,
        focusRing,
      )}
    >
      {children}
    </a>
  );
}

/** Name + display title, icon links, the résumé download and ©; stacked and centred on phones. */
export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 md:mt-24">
      <Container wide className="py-10">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-fg">{profile.name}</p>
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
              className={cn(
                'inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent',
                colorTransition,
                focusRing,
              )}
            >
              Download résumé
              <ArrowDown aria-hidden="true" className="h-4 w-4 text-accent" />
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-muted sm:text-left">
          © <Year buildYear={new Date().getFullYear()} /> {profile.name}
        </p>
      </Container>
    </footer>
  );
}
