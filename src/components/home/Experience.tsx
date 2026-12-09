import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { roleDates } from '@/content/selectors';
import type { WorkProject } from '@/content/types';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { ExpandableBullets } from './ExpandableBullets';

const MAX_CHIPS = 8;

/** One timeline row: the 1px rail (omitted on the last row) and a dot level with the row's heading. */
function TimelineItem({ last = false, muted = false, children }: { last?: boolean; muted?: boolean; children: ReactNode }) {
  return (
    <li className={cn('relative pl-8 md:pl-12', !last && 'pb-16 md:pb-20')}>
      {!last ? <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-px bg-line" /> : null}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 top-[0.55rem] h-[11px] w-[11px] rounded-full border-2 bg-bg',
          muted ? 'border-muted' : 'border-accent',
        )}
      />
      {children}
    </li>
  );
}

/** "Company · dates": the separator stays with the dates when the line wraps. */
function MetaLine({ place, dates }: { place: string; dates: string }) {
  return (
    <p className="mt-1.5 text-base md:text-lg">
      <span className="font-medium text-fg">{place}</span>{' '}
      <span className="whitespace-nowrap text-muted">
        <span aria-hidden="true">·</span> {dates}
      </span>
    </p>
  );
}

function Project({ project }: { project: WorkProject }) {
  const titleId = `${project.id}-title`;
  const chips = project.tech.slice(0, MAX_CHIPS);
  const more = project.tech.length - chips.length;

  return (
    <article aria-labelledby={titleId} className="py-8 first:pt-0 last:pb-0">
      <h4 id={titleId} className="text-lg font-semibold text-fg md:text-xl">
        {project.name}
      </h4>
      <p className="mt-2 max-w-[70ch] text-base text-muted md:text-lg">{project.summary}</p>

      <div className="mt-4">
        <ExpandableBullets id={project.id} bullets={project.bullets} />
      </div>

      <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
        {chips.map((t) => (
          <li key={t}>
            <Chip>{t}</Chip>
          </li>
        ))}
        {more > 0 ? (
          <li>
            <Chip>
              <span aria-hidden="true">+{more}</span>
              <span className="sr-only">{more} more</span>
            </Chip>
          </li>
        ) : null}
      </ul>

      {project.caseStudySlug ? (
        <Link
          href={`/work/${project.caseStudySlug}`}
          className={cn(
            '-mx-1 mt-5 inline-flex items-center gap-1.5 rounded-sm px-1 py-1 text-sm font-medium text-fg underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent',
            colorTransition,
            focusRing,
          )}
        >
          Read case study<span className="sr-only">: {project.name}</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      ) : null}
    </article>
  );
}

/** Server-rendered timeline, always expanded; only the bullet expanders are client components. */
export function Experience() {
  const { roles, education } = profile;

  return (
    <Section id="experience" eyebrow="Career" title="Experience" intro="Roles, projects and education.">
      <ol>
        {roles.map((role) => (
          <TimelineItem key={role.id}>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-fg md:text-2xl">{role.title}</h3>
              <MetaLine place={role.company} dates={roleDates(role)} />
            </div>
            <div className="mt-8 divide-y divide-line">
              {role.projects.map((project) => (
                <Project key={project.id} project={project} />
              ))}
            </div>
          </TimelineItem>
        ))}

        <TimelineItem last muted>
          <p className="text-sm font-medium uppercase tracking-wider text-muted">Education</p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-fg md:text-2xl">{education.degree}</h3>
          <MetaLine place={education.institution} dates={`${education.start} – ${education.end}`} />
        </TimelineItem>
      </ol>

      <div className="mt-14 pl-8 md:pl-12">
        <Button href={profile.resumeUrl} download={profile.resumeFileName} variant="secondary">
          <Download aria-hidden="true" className="h-4 w-4" />
          Download Resume
        </Button>
      </div>
    </Section>
  );
}
