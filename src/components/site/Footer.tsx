import type { ReactNode } from 'react';
import { Mail } from 'lucide-react';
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
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn('inline-flex h-10 w-10 items-center justify-center rounded-md', linkClass)}
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © <Year buildYear={new Date().getFullYear()} /> {profile.name}
        </p>
        <ul className="-ml-2.5 flex items-center gap-1 sm:ml-0 sm:-mr-2.5">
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
          <li>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn('ml-2 inline-flex h-10 items-center rounded-md px-2.5 text-sm', linkClass)}
            >
              Resume
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
