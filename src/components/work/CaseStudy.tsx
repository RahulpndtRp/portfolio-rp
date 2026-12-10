import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { profile } from '@/content/profile';
import { adjacentCaseStudies, roleDates, type CaseStudy as CaseStudyData } from '@/content/selectors';
import type { Metric, Point } from '@/content/types';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { FlowDiagram } from './FlowDiagram';

const label = 'font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]';
const textLink = cn(
  '-mx-1 inline-flex items-center gap-1.5 rounded-full px-1 py-1 text-sm font-semibold text-muted hover:text-fg',
  colorTransition,
  focusRing,
);

/** A glass tile holding one titled block of the case study; ids are prefixed so they never clash with home ids. */
function Block({ id, title, children, className }: { id: string; title: string; children: ReactNode; className?: string }) {
  const titleId = `cs-${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={cn('reveal tile scroll-mt-24 p-6 sm:p-8 lg:p-10', className)}>
      <h2 id={titleId} className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-fg sm:text-[32px]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Every metric as a tile: a rainbow numeral over its label (qualifiers kept verbatim). */
function MetricStrip({ metrics }: { metrics: Metric[] }) {
  const odd = metrics.length % 2 === 1;
  return (
    <ul role="list" className={cn('grid grid-cols-2 gap-4', metrics.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
      {metrics.map((m, i) => (
        <li
          key={m.label}
          className={cn('tile flex flex-col justify-between p-5 sm:p-6', odd && i === metrics.length - 1 && 'col-span-2 lg:col-span-1')}
        >
          <p className="text-rainbow inline-block self-start pb-1 font-display text-[38px] font-extrabold leading-none tracking-[-0.04em] tabular-nums sm:text-[48px]">
            {m.value}
          </p>
          <p className="mt-3 text-[15px] leading-snug text-muted">{m.label}</p>
        </li>
      ))}
    </ul>
  );
}

/** Qualitative outcomes (the resume has no numbers here) as tiles with a check mark. */
function OutcomeStrip({ outcomes }: { outcomes: string[] }) {
  return (
    <ul role="list" className="grid gap-4 md:grid-cols-3">
      {outcomes.map((text) => (
        <li key={text} className="tile flex gap-4 p-5 sm:p-6">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F472B6] to-[#A78BFA] text-accent-ink">
            <Check size={18} strokeWidth={2.75} />
          </span>
          <span className="text-base leading-snug text-fg">{text}</span>
        </li>
      ))}
    </ul>
  );
}

function Points({ items }: { items: Point[] }) {
  return (
    // Columns (not a grid) so each column reads top to bottom with no holes beside tall items.
    <ul role="list" className="text-base leading-relaxed text-fg lg:columns-2 lg:gap-12">
      {items.map((point, i) => (
        <li key={point.title} className="mb-5 flex break-inside-avoid gap-4">
          <span aria-hidden="true" className="w-6 shrink-0 pt-[3px] font-mono text-[13px] font-medium text-accent-2">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>
            <strong className="block font-display font-bold text-fg">{point.title}</strong>
            <span className="mt-1 block text-muted">{point.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function AdjacentLink({ study, direction }: { study: CaseStudyData; direction: 'prev' | 'next' }) {
  const next = direction === 'next';
  return (
    <Link
      href={`/work/${study.project.caseStudySlug}`}
      className={cn('tile group block h-full p-6 hover:bg-white/[0.1]', next && 'sm:text-right', colorTransition, focusRing)}
    >
      <span className={cn('flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent', next && 'sm:justify-end')}>
        {next ? null : <ArrowLeft aria-hidden="true" className="h-4 w-4" />}
        {next ? 'Next case study' : 'Previous case study'}
        {next ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
        {/* Separator for the link name: "Previous case study: <name>", not "…study<name>". */}
        <span className="sr-only">: </span>
      </span>
      <span className="mt-3 block font-display text-lg font-bold leading-snug text-fg">{study.project.name}</span>
    </Link>
  );
}

/**
 * A case-study page (v3 tiles) built only from resume facts: header with metrics (or qualitative outcomes when
 * the resume has none), the problem and the result, a flow diagram of how the system works, every bullet, and
 * the stack. "All work" goes back to the home proof list; "Full experience" to the project on /experience.
 */
export function CaseStudy({ study }: { study: CaseStudyData }) {
  const { project, role } = study;
  const slug = project.caseStudySlug ?? project.id;
  const { prev, next } = adjacentCaseStudies(slug);
  const hasMetrics = project.metrics.length > 0;
  const pillar = profile.pillars.find((p) => p.id === project.pillar);
  const tags = [pillar?.title, ...(project.badges ?? [])].filter(Boolean);

  return (
    <article className="pt-4 md:pt-6">
      <Container className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1">
          <Link href="/#work" className={textLink}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All work
          </Link>
          <Link href={`/experience#${project.id}`} className={textLink}>
            Full experience
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <header className="space-y-4">
          <div className="tile p-6 sm:p-8 lg:p-12">
            {tags.length ? <p className={label}>{tags.join(' · ')}</p> : null}
            <h1 className="mt-4 max-w-[22ch] text-balance font-display text-[34px] font-extrabold leading-[1.04] tracking-[-0.035em] text-fg sm:text-[44px] lg:text-[56px]">
              {project.name}
            </h1>
            <p className="mt-5 text-base sm:text-lg">
              <span className="font-semibold text-fg">{role.company}</span>{' '}
              <span className="text-muted">
                <span aria-hidden="true">·</span> {role.title}{' '}
                <span className="whitespace-nowrap">
                  <span aria-hidden="true">·</span> {roleDates(role)}
                </span>
              </span>
            </p>
          </div>

          <section aria-labelledby="cs-results-title">
            <h2 id="cs-results-title" className="sr-only">
              {hasMetrics ? 'Results' : 'Outcomes'}
            </h2>
            {hasMetrics ? <MetricStrip metrics={project.metrics} /> : <OutcomeStrip outcomes={project.outcomes} />}
          </section>
        </header>

        <Block id="problem" title="Problem">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              {project.story ? (
                <p className="text-pretty text-xl leading-snug text-fg sm:text-[22px]">{project.story.problem}</p>
              ) : null}
              <p className="mt-5 text-base leading-relaxed text-muted">{project.overview}</p>
            </div>
            {project.story ? (
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 lg:col-span-5 lg:self-start">
                <p className={label}>The result</p>
                <p className="mt-3 text-base leading-relaxed text-fg">{project.story.result}</p>
              </div>
            ) : null}
          </div>
        </Block>

        {project.diagram ? (
          <Block id="how-it-works" title="How it works">
            <FlowDiagram diagram={project.diagram} />
          </Block>
        ) : null}

        <Block id="built" title="What I built">
          <Points items={project.points} />
        </Block>

        <Block id="stack" title="Stack">
          <ul role="list" aria-label="Tech stack" className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm text-fg">
                {t}
              </li>
            ))}
          </ul>
        </Block>

        {prev || next ? (
          <nav aria-label="More case studies" className="grid gap-4 sm:grid-cols-2">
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
          className="reveal tile flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10"
        >
          <div>
            <p className={label}>Next step</p>
            <h2 id="cs-cta-title" className="mt-3 font-display text-[28px] font-extrabold leading-[1.05] tracking-[-0.03em] text-fg sm:text-[34px]">
              Interested in this work? <span className="text-rainbow">Say hello.</span>
            </h2>
            <p className="mt-3 max-w-[48ch] text-base text-muted">The résumé has the full picture, or get in touch directly.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg">
              Download résumé
              <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
            </Button>
            <Button href="/#contact" variant="secondary" size="lg">
              Say hello
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
            </Button>
          </div>
        </section>
      </Container>
    </article>
  );
}
