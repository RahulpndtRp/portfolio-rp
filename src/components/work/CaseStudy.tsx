import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { adjacentCaseStudies, roleDates, type CaseStudy as CaseStudyData } from '@/content/selectors';
import type { Metric } from '@/content/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { FlowDiagram } from './FlowDiagram';

/** A titled block of the case study; ids are prefixed so they never clash with home-page ids. */
function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const titleId = `cs-${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="reveal mt-16 scroll-mt-20 md:mt-24">
      <h2 id={titleId} className="font-display text-2xl font-semibold tracking-tight text-fg md:text-[28px]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Every metric as a tile: an accent numeral over its label (qualifiers kept verbatim). */
function MetricStrip({ metrics }: { metrics: Metric[] }) {
  const odd = metrics.length % 2 === 1;
  return (
    <ul role="list" className={cn('grid grid-cols-2 gap-3 md:gap-4', metrics.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
      {metrics.map((m, i) => (
        <li
          key={m.label}
          className={cn(
            'rounded-xl border border-line bg-surface-2 p-4 md:p-5',
            odd && i === metrics.length - 1 && 'col-span-2 lg:col-span-1',
          )}
        >
          <p className="font-display text-[32px] font-semibold leading-none tracking-tight text-accent tabular-nums lg:text-[40px]">
            {m.value}
          </p>
          <p className="mt-3 text-sm leading-snug text-muted">{m.label}</p>
        </li>
      ))}
    </ul>
  );
}

/** Qualitative outcomes (no resume numbers) as tiles with a check mark. */
function OutcomeStrip({ outcomes }: { outcomes: string[] }) {
  return (
    <ul role="list" className="grid gap-3 md:grid-cols-3 md:gap-4">
      {outcomes.map((text) => (
        <li key={text} className="flex gap-3.5 rounded-xl border border-line bg-surface-2 p-4 md:p-5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-accent">
            <Check aria-hidden="true" size={18} strokeWidth={2} />
          </span>
          <span className="text-[15px] leading-snug text-fg">{text}</span>
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    // Columns (not a grid) so each column reads top to bottom with no holes beside tall items.
    <ul role="list" className="text-base leading-relaxed text-fg md:text-[17px] lg:columns-2 lg:gap-12">
      {items.map((text) => (
        <li key={text} className="mb-4 flex break-inside-avoid gap-3.5">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent-2" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function AdjacentLink({ study, direction }: { study: CaseStudyData; direction: 'prev' | 'next' }) {
  const next = direction === 'next';
  return (
    <Card href={`/work/${study.project.caseStudySlug}`} className={cn('h-full rounded-2xl', next && 'sm:text-right')}>
      <span className={cn('flex items-center gap-1.5 text-sm text-muted', next && 'sm:justify-end')}>
        {next ? null : <ArrowLeft aria-hidden="true" className="h-4 w-4" />}
        {next ? 'Next case study' : 'Previous case study'}
        {next ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
        {/* Separator for the link name: "Previous case study: <name>", not "…study<name>". */}
        <span className="sr-only">: </span>
      </span>
      <span className="mt-2 block font-display font-semibold text-fg">{study.project.name}</span>
    </Card>
  );
}

/**
 * A case-study page built only from resume facts: header with metrics (or qualitative outcomes when the
 * resume has none), the problem, a flow diagram of how the system works, every bullet, and the stack.
 */
export function CaseStudy({ study }: { study: CaseStudyData }) {
  const { project, role } = study;
  const slug = project.caseStudySlug ?? project.id;
  const { prev, next } = adjacentCaseStudies(slug);
  const hasMetrics = project.metrics.length > 0;
  const pillar = profile.pillars.find((p) => p.id === project.pillar);

  return (
    <article className="pb-16 pt-10 md:pb-24 md:pt-14">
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

        <header className="mt-8 md:mt-10">
          {pillar || project.badges?.length ? (
            <div className="mb-5 flex flex-wrap gap-2">
              {pillar ? <Badge>{pillar.title}</Badge> : null}
              {(project.badges ?? []).map((b) => (
                <Badge key={b}>{b}</Badge>
              ))}
            </div>
          ) : null}
          <h1 className="max-w-[24ch] font-display text-[32px] font-semibold leading-[1.1] tracking-tight text-fg md:text-5xl md:leading-[1.08]">
            {project.name}
          </h1>
          <p className="mt-4 text-base md:text-lg">
            <span className="font-medium text-fg">{role.company}</span>{' '}
            <span className="text-muted">
              <span aria-hidden="true">·</span> {role.title}{' '}
              <span className="whitespace-nowrap">
                <span aria-hidden="true">·</span> {roleDates(role)}
              </span>
            </span>
          </p>

          <section aria-labelledby="cs-results-title" className="mt-10 md:mt-12">
            <h2 id="cs-results-title" className="sr-only">
              {hasMetrics ? 'Results' : 'Outcomes'}
            </h2>
            {hasMetrics ? <MetricStrip metrics={project.metrics} /> : <OutcomeStrip outcomes={project.outcomes} />}
          </section>
        </header>

        <Block id="problem" title="Problem">
          {project.story ? (
            <p className="max-w-[60ch] text-lg leading-relaxed text-fg md:text-xl">{project.story.problem}</p>
          ) : null}
          <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-muted md:text-[17px]">{project.overview}</p>
        </Block>

        {project.diagram ? (
          <Block id="how-it-works" title="How it works">
            <FlowDiagram diagram={project.diagram} />
          </Block>
        ) : null}

        <Block id="built" title="What I built">
          <Bullets items={project.bullets} />
        </Block>

        <Block id="stack" title="Stack">
          <ul role="list" aria-label="Tech stack" className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>
        </Block>

        {prev || next ? (
          <nav aria-label="More case studies" className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-24">
            {prev ? (
              <div>
                <AdjacentLink study={prev} direction="prev" />
              </div>
            ) : null}
            {/* Next stays in the right-hand column even when there is no previous study. */}
            {next ? (
              <div className="sm:col-start-2">
                <AdjacentLink study={next} direction="next" />
              </div>
            ) : null}
          </nav>
        ) : null}

        <section
          aria-labelledby="cs-cta-title"
          className="mt-16 rounded-2xl border border-line bg-surface p-6 md:mt-20 md:flex md:items-center md:justify-between md:gap-8 md:p-10"
        >
          <div>
            <h2 id="cs-cta-title" className="font-display text-2xl font-semibold tracking-tight text-fg">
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
