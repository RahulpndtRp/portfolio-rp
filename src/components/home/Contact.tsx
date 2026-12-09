import type { ReactNode } from 'react';
import { ArrowDown, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { ContactForm } from './ContactForm';
import { CopyEmailButton } from './CopyEmailButton';

const FORM_TITLE_ID = 'contact-form-title';

const textLink = cn(
  'rounded-sm text-base font-semibold text-fg underline-offset-4 hover:text-accent hover:underline md:text-lg',
  colorTransition,
  focusRing,
);

/** "https://www.linkedin.com/in/x/" -> "linkedin.com/in/x" */
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden="true" className="flex h-10 shrink-0 items-center text-accent">
        {icon}
      </span>
      {/* Wrapped items (the copy button on narrow screens) stay aligned with the text, not the icon. */}
      <div className="flex min-h-10 min-w-0 flex-wrap items-center gap-x-3 gap-y-1">{children}</div>
    </li>
  );
}

/** Two tiles: how to reach me (email, profiles) and the message form. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="reveal grid scroll-mt-24 gap-4 pt-10 md:pt-14 lg:grid-cols-12">
      <div className="tile flex flex-col p-6 sm:p-8 lg:col-span-5">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]">Get in touch</p>
        <h2 id="contact-title" className="mt-3 font-display text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] text-fg sm:text-[40px]">
          Say <span className="text-rainbow">hello.</span>
        </h2>
        <p className="mt-4 text-lg text-muted">Open to Data Scientist / AI/ML Engineer roles</p>

        <ul role="list" className="mt-6 space-y-2">
          <Row icon={<Mail className="h-5 w-5" />}>
            <a href={`mailto:${profile.email}`} className={cn(textLink, 'break-all')}>
              {profile.email}
            </a>
            <CopyEmailButton email={profile.email} />
          </Row>
          <Row icon={<LinkedInIcon className="h-5 w-5" />}>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={textLink}>
              {displayUrl(profile.links.linkedin)}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Row>
          <Row icon={<GitHubIcon className="h-5 w-5" />}>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={textLink}>
              {displayUrl(profile.links.github)}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Row>
        </ul>

        <div className="mt-8 lg:mt-auto lg:pt-8">
          <Button href={profile.resumeUrl} download={profile.resumeFileName} variant="secondary" size="lg">
            Download résumé
            <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
          </Button>
        </div>
      </div>

      <div className="tile p-6 sm:p-8 lg:col-span-7">
        <h3 id={FORM_TITLE_ID} className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
          Send a message
        </h3>
        <div className="mt-6">
          <ContactForm email={profile.email} labelledBy={FORM_TITLE_ID} />
        </div>
      </div>
    </section>
  );
}
