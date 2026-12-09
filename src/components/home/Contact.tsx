import type { ReactNode } from 'react';
import { Download, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { ContactForm } from './ContactForm';
import { CopyEmailButton } from './CopyEmailButton';

const FORM_TITLE_ID = 'contact-form-title';

const textLink = cn(
  'rounded-sm text-base text-fg underline-offset-4 hover:text-accent hover:underline md:text-lg',
  colorTransition,
  focusRing,
);

/** "https://www.linkedin.com/in/x/" -> "linkedin.com/in/x" */
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden="true" className="flex h-10 shrink-0 items-center text-muted">
        {icon}
      </span>
      {/* Wrapped items (the copy button on narrow screens) stay aligned with the text, not the icon. */}
      <div className="flex min-h-10 min-w-0 flex-wrap items-center gap-x-3 gap-y-1">{children}</div>
    </li>
  );
}

export function Contact() {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact" tone="raised">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <h3 className="text-xl font-semibold tracking-tight text-fg md:text-2xl">
            Open to Data Scientist / AI/ML Engineer roles
          </h3>
          <p className="mt-4 max-w-[70ch] text-base text-muted md:text-lg">
            Email is the most direct way to reach me, or send a message with the form.
          </p>

          <ul role="list" className="mt-8 space-y-2">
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

          <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg" className="mt-10">
            <Download aria-hidden="true" className="h-4 w-4" />
            Download Resume
          </Button>
        </div>

        <div className="md:col-span-7">
          {/* The card keeps the section's `surface` (not surface-2) so line-strong field edges stay >= 3:1 on it. */}
          <Card className="md:p-8">
            <h3 id={FORM_TITLE_ID} className="text-xl font-semibold tracking-tight text-fg">
              Send a message
            </h3>
            <div className="mt-6">
              <ContactForm email={profile.email} labelledBy={FORM_TITLE_ID} />
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
