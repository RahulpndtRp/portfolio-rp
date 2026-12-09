import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { profile } from '@/content/profile';
import { roleDates } from '@/content/selectors';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { absoluteUrl } from '@/lib/site';
import { cn } from '@/lib/utils';

const TITLE = `Experience — ${profile.name}`;
const DESCRIPTION = `${profile.name}'s full career: every role and project with its resume bullets and stack, plus education, certifications, hackathon wins and technical skills.`;

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const url = absoluteUrl('/experience');
  // A page-level openGraph/twitter object replaces the root one, so carry the shared card over explicitly.
  const { openGraph, twitter } = await parent;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { type: 'profile', url, title: TITLE, description: DESCRIPTION, siteName: profile.name, images: openGraph?.images },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: twitter?.images },
  };
}

const label = 'font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]';

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-14 scroll-mt-24 md:mt-20">
      <h2 id={`${id}-title`} className="font-display text-[28px] font-extrabold tracking-[-0.02em] text-fg md:text-4xl">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/**
 * The full career, plainly: every role with every project, all resume bullets and the stack; education as
 * its own block (education is not experience); certifications, wins, skills and open source.
 * A first version: the v3 design for this page comes next.
 */
export default function ExperiencePage() {
  return (
    <Container className="pb-8 pt-10 md:pt-14">
      <p className={label}>{`${profile.headline} · ${profile.yearsOfExperience} years`}</p>
      <h1 className="mt-4 font-display text-[44px] font-extrabold leading-none tracking-[-0.04em] text-fg md:text-[64px]">Experience</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-muted">{profile.summary}</p>
      <div className="mt-8">
        <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg">
          Download résumé
          <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
        </Button>
      </div>

      <Block id="roles" title="Work">
        <ol role="list" className="space-y-6">
          {profile.roles.map((role) => (
            <li key={role.id} id={role.id} className="tile scroll-mt-24 p-6 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-fg md:text-[28px]">{role.company}</h3>
              <p className="mt-1 text-base text-muted md:text-lg">
                {role.title} <span aria-hidden="true">·</span> <span className="whitespace-nowrap">{roleDates(role)}</span>
              </p>
              <ul role="list" className="mt-6 space-y-8">
                {role.projects.map((project) => (
                  <li key={project.id} id={project.id} className="scroll-mt-24 border-t border-white/15 pt-6">
                    <h4 className="font-display text-xl font-bold leading-snug text-fg">{project.name}</h4>
                    <p className="mt-2 max-w-[75ch] text-base text-muted">{project.overview}</p>
                    <ul role="list" className="mt-4 space-y-2 text-base leading-relaxed text-fg">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-muted">
                      <span className="font-semibold text-fg">Stack: </span>
                      {project.tech.join(' · ')}
                    </p>
                    {project.caseStudySlug ? (
                      <Link
                        href={`/work/${project.caseStudySlug}`}
                        className={cn(
                          'mt-4 inline-flex items-center gap-1.5 rounded-full py-1 text-[15px] font-semibold text-fg underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent',
                          colorTransition,
                          focusRing,
                        )}
                      >
                        Case study<span className="sr-only">: {project.name}</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="education" title="Education">
        <div data-education className="tile p-6 sm:p-8">
          <p className="font-display text-xl font-bold text-fg">{profile.education.degree}</p>
          <p className="mt-1 text-base text-muted">
            {profile.education.institution} <span aria-hidden="true">·</span>{' '}
            <span className="whitespace-nowrap">{`${profile.education.start} – ${profile.education.end}`}</span>
          </p>
        </div>
      </Block>

      <Block id="certifications" title="Certifications & wins">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="tile-warm p-6 sm:p-8">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.08em] sm:text-[13px]">Hackathon wins</h3>
            <ul role="list" className="mt-3 space-y-2 text-lg font-bold">
              {profile.awards.map((a) => (
                <li key={a.title}>{a.title}</li>
              ))}
            </ul>
          </div>
          <div className="tile p-6 sm:p-8">
            <h3 className={label}>Certifications</h3>
            <ul role="list" className="mt-3 space-y-2 text-base text-fg">
              {profile.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <Block id="skills" title="Technical skills">
        <dl className="tile grid gap-x-8 gap-y-5 p-6 sm:p-8 md:grid-cols-[minmax(0,14rem)_1fr]">
          {profile.skills.map((group) => (
            <div key={group.label} className="contents">
              <dt className={cn(label, 'md:pt-0.5')}>{group.label}</dt>
              <dd className="text-base text-muted">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block id="open-source" title="Open source">
        <ul role="list" className="grid gap-4 md:grid-cols-3">
          {profile.openSource.map((repo) => (
            <li key={repo.href} className="tile flex flex-col p-6">
              <a
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn('self-start rounded-sm font-display text-lg font-bold text-fg underline-offset-4 hover:text-accent hover:underline', colorTransition, focusRing)}
              >
                {repo.name}
                <span className="sr-only"> on GitHub (opens in a new tab)</span>
              </a>
              <p className="mt-2 text-[15px] text-muted">{repo.description}</p>
              <p className="mt-3 text-sm text-muted">{repo.tech.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </Block>
    </Container>
  );
}
