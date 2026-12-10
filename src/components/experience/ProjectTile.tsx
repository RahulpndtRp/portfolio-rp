import Link from 'next/link';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { profile } from '@/content/profile';
import type { Point, WorkProject } from '@/content/types';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

const label = 'font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]';

function PointRow({ point, index }: { point: Point; index: number }) {
  return (
    <li className="flex gap-4 border-t border-white/10 py-3.5 first:border-t-0 first:pt-0">
      <span aria-hidden="true" className="w-6 shrink-0 pt-[3px] font-mono text-[13px] font-medium text-accent-2">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="text-[15px] leading-relaxed sm:text-base">
        <strong className="block font-display font-bold text-fg">{point.title}</strong>
        <span className="mt-1 block text-muted">{point.text}</span>
      </span>
    </li>
  );
}

/**
 * One project on /experience (`id` = project id, the target of the home proof rows): a summary only:
 * name, overview, key numbers (qualifiers intact) or outcomes, the result and the stack. Detail is one
 * step away: the case-study page, or for the two projects without one a native <details> with their points (server HTML, keyboard toggle, no JS).
 */
export function ProjectTile({ project }: { project: WorkProject }) {
  const pillar = profile.pillars.find((p) => p.id === project.pillar);
  const titleId = `${project.id}-title`;
  const odd = project.metrics.length % 2 === 1;

  return (
    <article id={project.id} aria-labelledby={titleId} className="reveal tile scroll-mt-24 p-6 sm:p-8 lg:p-10">
      {/* Phones: name, numbers, then points. lg: text on the left (two rows), numbers and stack on the right. */}
      <div className="grid gap-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0">
        <div className="lg:col-span-7 lg:row-start-1">
          {pillar || project.badges?.length ? (
            <p className={label}>{[pillar?.title, ...(project.badges ?? [])].filter(Boolean).join(' · ')}</p>
          ) : null}
          <h3 id={titleId} className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-fg sm:text-[28px]">
            {project.name}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted">{project.overview}</p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-white/10 lg:pl-10">
          {project.metrics.length > 0 ? (
            <ul role="list" aria-label="Key numbers" className="grid grid-cols-2 gap-3">
              {project.metrics.map((m, i) => (
                <li
                  key={m.label}
                  className={cn('rounded-2xl border border-white/10 bg-white/[0.04] p-4', odd && i === project.metrics.length - 1 && 'col-span-2')}
                >
                  <p className="text-rainbow inline-block pb-0.5 font-display text-[32px] font-extrabold leading-none tracking-[-0.03em] tabular-nums sm:text-[36px]">
                    {m.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-muted">{m.label}</p>
                </li>
              ))}
            </ul>
          ) : project.outcomes.length > 0 ? (
            <ul role="list" aria-label="Outcomes" className="space-y-2.5">
              {project.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[15px] leading-snug text-fg">
                  <span aria-hidden="true" className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          ) : null}

          <ul role="list" aria-label={`${project.shortName ?? project.name} stack`} className={cn('flex flex-wrap gap-2', (project.metrics.length > 0 || project.outcomes.length > 0) && 'mt-6')}>
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[13px] text-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:pt-7">
          {/* Projects with outcomes (no numbers) already state the result on the right. */}
          {project.story && project.metrics.length > 0 ? (
            <>
              <h4 className={label}>The result</h4>
              <p className="mt-3 text-base leading-relaxed text-fg">{project.story.result}</p>
            </>
          ) : null}
          {project.caseStudySlug ? (
            <Link
              href={`/work/${project.caseStudySlug}`}
              className={cn(
                'mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.06] px-4 py-2 text-sm font-semibold text-fg hover:bg-white/[0.12]',
                colorTransition,
                focusRing,
              )}
            >
              See how it was built<span className="sr-only">: {project.name}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-accent" />
            </Link>
          ) : (
            <details className="group">
              <summary
                className={cn(
                  'inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-line-strong bg-white/[0.06] px-4 py-2 text-sm font-semibold text-fg hover:bg-white/[0.12] [&::-webkit-details-marker]:hidden',
                  colorTransition,
                  focusRing,
                )}
              >
                <span className="group-open:hidden">Show details</span>
                <span className="hidden group-open:inline">Hide details</span>
                <ChevronDown aria-hidden="true" className="h-4 w-4 text-accent transition-transform group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <ul role="list" className="mt-5">
                {project.points.map((pt, i) => (
                  <PointRow key={pt.title} point={pt} index={i} />
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </article>
  );
}
