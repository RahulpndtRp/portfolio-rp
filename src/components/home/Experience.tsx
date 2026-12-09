import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Download, GraduationCap } from 'lucide-react';
import { profile } from '@/content/profile';
import { roleDates } from '@/content/selectors';
import type { Role, WorkProject } from '@/content/types';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { yearTicks } from '@/lib/timeline';
import { cn } from '@/lib/utils';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "May 2024" -> months since year 0; "Present" -> the build month. */
function monthIndex(date: string): number {
  if (date === 'Present') {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [month, year] = date.split(' ');
  const m = MONTHS.indexOf(month);
  if (m === -1 || !year) throw new Error(`unparseable date: ${date}`);
  return Number(year) * 12 + m;
}

/** "September 2021" -> "Sep 2021" (the bar is narrow; the role cards carry the full dates). */
const shortDate = (date: string) => (date === 'Present' ? 'Present' : `${date.slice(0, 3)} ${date.split(' ')[1]}`);

type Tone = 'edu' | 'past' | 'current';

// One colour per period, shared by the bar segment, its flag and the role card's dot.
const TONES: Record<Tone, { bar: string; dot: string; flag: string }> = {
  edu: { bar: 'bg-accent-2/35', dot: 'bg-accent-2/60', flag: 'border-accent-2/50' },
  past: { bar: 'bg-accent-2-strong', dot: 'bg-accent-2-strong', flag: 'border-accent-2-strong' },
  current: { bar: 'bg-accent', dot: 'bg-accent', flag: 'border-accent' },
};

const roleTone = (role: Role): Tone => (role.end === 'Present' ? 'current' : 'past');

interface Period {
  key: string;
  label: string;
  dates: string;
  start: number;
  end: number;
  tone: Tone;
}

/**
 * The horizontal bar, 2017 to the present, with one proportional segment per period.
 * Decorative: every fact on it is repeated as text in the role cards and the education row.
 */
function TimelineBar() {
  const { education, roles } = profile;
  const periods: Period[] = [
    {
      key: 'edu',
      label: 'B.Tech',
      dates: `${shortDate(education.start)} – ${shortDate(education.end)}`,
      start: monthIndex(education.start),
      end: monthIndex(education.end),
      tone: 'edu',
    },
    ...[...roles].reverse().map((role) => ({
      key: role.id,
      label: role.company,
      dates: `${shortDate(role.start)} – ${shortDate(role.end)}`,
      start: monthIndex(role.start),
      end: monthIndex(role.end),
      tone: roleTone(role),
    })),
  ];
  const first = Math.min(...periods.map((p) => p.start));
  const last = Math.max(...periods.map((p) => p.end)) + 1; // a period covers its end month
  const span = last - first;
  const pct = (month: number) => `${((month - first) / span) * 100}%`;
  const years = yearTicks(first, last); // none within ~6 months of "Now"

  return (
    <div aria-hidden="true" data-timeline-bar className="hidden lg:block">
      {/* Flags: label + dates, standing on the segment they name. */}
      <div className="relative h-14">
        {periods.map((p) => (
          <div
            key={p.key}
            className={cn('absolute bottom-0 border-l-2 pb-2 pl-3', TONES[p.tone].flag)}
            style={{ left: pct(p.start) }}
          >
            <p className="whitespace-nowrap font-display text-[15px] font-semibold leading-tight text-fg">{p.label}</p>
            <p className="mt-0.5 whitespace-nowrap text-[13px] text-muted tabular-nums">{p.dates}</p>
          </div>
        ))}
      </div>

      <div className="relative h-2.5 rounded-full bg-surface-2">
        {periods.map((p) => (
          <span
            key={p.key}
            className={cn('absolute inset-y-0 rounded-full ring-2 ring-bg', TONES[p.tone].bar)}
            style={{ left: pct(p.start), width: `calc(${pct(p.end + 1)} - ${pct(p.start)})` }}
          />
        ))}
      </div>

      {/* Year ticks: January of each year. */}
      <div className="relative mt-2 h-5 text-xs text-muted tabular-nums">
        {years.map((y) => (
          <span key={y} className="absolute -translate-x-1/2" style={{ left: pct(y * 12) }}>
            {y}
          </span>
        ))}
        <span className="absolute right-0 font-medium text-accent">Now</span>
      </div>
    </div>
  );
}

function ProjectLine({ project }: { project: WorkProject }) {
  if (project.caseStudySlug) {
    const pillar = profile.pillars.find((p) => p.id === project.pillar);
    return (
      <li>
        <Link
          href={`/work/${project.caseStudySlug}`}
          className={cn('group -mx-2 flex items-start justify-between gap-4 rounded-lg px-2 py-2.5 hover:bg-surface-2', colorTransition, focusRing)}
        >
          <span className="min-w-0">
            <span className="block font-medium text-fg underline decoration-line-strong underline-offset-4 group-hover:decoration-accent">
              {project.shortName ?? project.name}
            </span>
            {/* sr-only separators: block spans alone give the link name "…PlatformAgentic AI systems". */}
            {pillar ? (
              <>
                <span className="sr-only">, </span>
                <span className="mt-1 block text-sm text-muted">{pillar.title}</span>
              </>
            ) : null}
            <span className="sr-only"> (case study)</span>
          </span>
          <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-accent" />
        </Link>
      </li>
    );
  }
  return (
    <li className="py-2.5">
      <p className="font-medium text-fg">{project.name}</p>
      {project.highlight ? <p className="mt-1 text-sm text-muted">{project.highlight}</p> : null}
    </li>
  );
}

/**
 * On small screens each item hangs off a vertical rail; from lg the bar above takes that job. The rail runs
 * from this item's dot (top-7) to the next one's: the list gap (space-y-6, 24px) plus top-7 (28px) = 52px.
 */
function RailItem({ tone, last = false, className, children }: { tone: Tone; last?: boolean; className?: string; children: ReactNode }) {
  return (
    <li className={cn('relative pl-7 lg:pl-0', className)}>
      {!last ? <span aria-hidden="true" className="absolute -bottom-[52px] left-[5px] top-7 w-px bg-line lg:hidden" /> : null}
      <span aria-hidden="true" className={cn('absolute left-0 top-7 h-[11px] w-[11px] rounded-full lg:hidden', TONES[tone].dot)} />
      {children}
    </li>
  );
}

function RoleCard({ role }: { role: Role }) {
  const titleId = `role-${role.id}-title`;
  return (
    <article aria-labelledby={titleId} className="h-full rounded-2xl border border-line bg-surface p-6 md:p-7">
      <p className="flex items-center gap-2 text-sm text-muted tabular-nums">
        <span aria-hidden="true" className={cn('hidden h-2 w-2 rounded-full lg:inline-block', TONES[roleTone(role)].dot)} />
        {roleDates(role)}
      </p>
      <h3 id={titleId} className="mt-3 font-display text-[20px] font-semibold leading-snug tracking-tight text-fg md:text-[22px]">
        {role.title}
      </h3>
      <p className="mt-1 font-medium text-fg">{role.company}</p>

      <p className="mt-6 border-t border-line pt-5 text-xs font-medium uppercase tracking-[0.08em] text-accent-2">Projects</p>
      <ul role="list" className="mt-2">
        {role.projects.map((project) => (
          <ProjectLine key={project.id} project={project} />
        ))}
      </ul>
    </article>
  );
}

const COUNT_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];

/** Condensed timeline: the roles and the degree. Project detail lives in Selected Work and the case studies. */
export function Experience() {
  const { roles, education } = profile;
  const since = Math.min(...roles.map((r) => Number(r.start.split(' ')[1])));
  const intro = `Where the work above was done: ${COUNT_WORDS[roles.length] ?? roles.length} roles since ${since}, after a ${education.degree}.`;

  return (
    <Section
      id="experience"
      eyebrow="Career"
      title="Experience"
      intro={intro}
    >
      <TimelineBar />

      <ol role="list" className="space-y-6 lg:mt-10 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
        {roles.map((role) => (
          <RailItem key={role.id} tone={roleTone(role)}>
            <RoleCard role={role} />
          </RailItem>
        ))}

        <RailItem tone="edu" last className="lg:col-span-2">
          <div className="flex items-start gap-4 rounded-2xl border border-line p-5 md:items-center md:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-surface-2 text-accent-2">
              <GraduationCap aria-hidden="true" size={20} strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent-2">Education</p>
              <h3 className="mt-1 font-display text-[17px] font-semibold leading-snug text-fg">{education.degree}</h3>
              <p className="mt-0.5 text-sm">
                <span className="text-fg">{education.institution}</span>{' '}
                <span className="block text-muted sm:inline">
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·{' '}
                  </span>
                  {`${education.start} – ${education.end}`}
                </span>
              </p>
            </div>
          </div>
        </RailItem>
      </ol>

      <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-fg">Full detail in the resume</p>
          <p className="mt-1 text-sm text-muted">Every project bullet, tool and certification.</p>
        </div>
        <Button href={profile.resumeUrl} download={profile.resumeFileName} variant="secondary" className="self-start sm:self-auto">
          <Download aria-hidden="true" className="h-4 w-4" />
          Download Resume
        </Button>
      </div>
    </Section>
  );
}
