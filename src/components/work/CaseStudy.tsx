import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { adjacentCaseStudies, roleDates, type CaseStudy as CaseStudyData } from '@/content/selectors';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

/** A titled block of the case study; ids are prefixed so they never clash with home-page ids. */
function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const titleId = `cs-${id}-title`;
  return (
    <section aria-labelledby={titleId} className="mt-14 md:mt-16">
      <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-fg">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bullets({ items, marker = 'bg-muted' }: { items: string[]; marker?: string }) {
  return (
    <ul className="max-w-[70ch] space-y-3 text-base text-fg md:text-[17px] md:leading-relaxed">
      {items.map((text) => (
        <li key={text} className="flex gap-3">
          <span aria-hidden="true" className={cn('mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px]', marker)} />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function AdjacentLink({ study, direction }: { study: CaseStudyData; direction: 'prev' | 'next' }) {
  const next = direction === 'next';
  return (
    <Card href={`/work/${study.project.caseStudySlug}`} className={cn('h-full', next && 'sm:text-right')}>
      <span className={cn('flex items-center gap-1.5 text-sm text-muted', next && 'sm:justify-end')}>
        {next ? null : <ArrowLeft aria-hidden="true" className="h-4 w-4" />}
        {next ? 'Next case study' : 'Previous case study'}
        {next ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
      </span>
      <span className="mt-2 block font-medium text-fg">{study.project.name}</span>
    </Card>
  );
}

/**
 * A case-study page built only from resume facts: overview, every bullet,
 * metrics (or qualitative outcomes when the resume has none) and stack.
 */
export function CaseStudy({ study }: { study: CaseStudyData }) {
  const { project, role } = study;
  const slug = project.caseStudySlug ?? project.id;
  const { prev, next } = adjacentCaseStudies(slug);
  const hasMetrics = project.metrics.length > 0;

  return (
    <article className="py-12 md:py-20">
      <Container>
        <Link
          href="/#work"
          className={cn(
            '-mx-1 inline-flex items-center gap-1.5 rounded-sm px-1 py-1 text-sm font-medium text-muted hover:text-fg',
            colorTransition,
            focusRing,
          )}
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          All work
        </Link>

        <header className="mt-8">
          <h1 className="max-w-[24ch] text-4xl font-semibold tracking-tight text-fg md:text-5xl">{project.name}</h1>
          <p className="mt-4 text-base md:text-lg">
            <span className="font-medium text-fg">{role.company}</span>{' '}
            <span className="text-muted">
              <span aria-hidden="true">·</span> {role.title}{' '}
              <span className="whitespace-nowrap">
                <span aria-hidden="true">·</span> {roleDates(role)}
              </span>
            </span>
          </p>
        </header>

        <Block id="overview" title="Overview">
          <p className="max-w-[70ch] text-base text-muted md:text-lg">{project.overview}</p>
        </Block>

        <Block id="built" title="What I built">
          <Bullets items={project.bullets} />
        </Block>

        {hasMetrics ? (
          <Block id="results" title="Results">
            {/* Four metrics sit in one row on desktop rather than 3 + an orphan. */}
            <ul
              className={cn(
                'grid gap-4 sm:grid-cols-2',
                project.metrics.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
              )}
            >
              {project.metrics.map((m) => (
                <li key={m.label} className="rounded-lg border border-line bg-surface p-5">
                  <p className="text-2xl font-semibold tabular-nums text-fg">{m.value}</p>
                  <p className="mt-1 text-sm text-muted">{m.label}</p>
                </li>
              ))}
            </ul>
          </Block>
        ) : (
          <Block id="outcomes" title="Outcomes">
            <Bullets items={project.outcomes} marker="bg-accent" />
          </Block>
        )}

        <Block id="stack" title="Stack">
          <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>
        </Block>

        {prev || next ? (
          <nav aria-label="More case studies" className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-20">
            <div>{prev ? <AdjacentLink study={prev} direction="prev" /> : null}</div>
            <div>{next ? <AdjacentLink study={next} direction="next" /> : null}</div>
          </nav>
        ) : null}

        <section
          aria-labelledby="cs-cta-title"
          className="mt-16 rounded-lg border border-line bg-surface-2 p-6 md:mt-20 md:flex md:items-center md:justify-between md:gap-8 md:p-10"
        >
          <div>
            <h2 id="cs-cta-title" className="text-2xl font-semibold tracking-tight text-fg">
              Interested in this work?
            </h2>
            <p className="mt-2 max-w-[50ch] text-base text-muted">
              The resume has the full picture. Or get in touch directly.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
            <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg">
              <Download aria-hidden="true" className="h-4 w-4" />
              Download Resume
            </Button>
            <Button href="/#contact" variant="secondary" size="lg">
              Contact
            </Button>
          </div>
        </section>
      </Container>
    </article>
  );
}
