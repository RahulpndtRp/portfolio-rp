import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { profile } from '@/content/profile';
import { caseStudies, roleDates, type CaseStudy } from '@/content/selectors';
import { GitHubIcon } from '@/components/icons';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

const MAX_CARD_METRICS = 2;
const MAX_CARD_CHIPS = 4;

const eyebrow = 'text-xs font-medium uppercase tracking-[0.08em] text-accent-2';

/** Small pill for the pillar and for extra badges such as "NVIDIA stack". */
function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-accent-2">
      {children}
    </span>
  );
}

/** One Problem / What I built / Result row: a 12px eyebrow over the text. */
function StoryRow({ label, children, strong = false }: { label: string; children: ReactNode; strong?: boolean }) {
  return (
    <div>
      <dt className={eyebrow}>{label}</dt>
      <dd className={cn('mt-1.5 text-[15px] leading-relaxed', strong ? 'text-fg' : 'text-muted')}>{children}</dd>
    </div>
  );
}

/** One case-study card. The whole card is the link (named by its title), so nothing inside it is interactive. */
function WorkCard({ study }: { study: CaseStudy }) {
  const { project, role } = study;
  const story = project.story;
  if (!story) throw new Error(`case study ${project.id} has no story`);

  const titleId = `work-${project.id}-title`;
  const pillar = profile.pillars.find((p) => p.id === project.pillar);
  const metrics = project.metrics.slice(0, MAX_CARD_METRICS);
  const outcomes = metrics.length === 0 ? project.outcomes.slice(0, MAX_CARD_METRICS) : [];
  const chips = project.tech.slice(0, MAX_CARD_CHIPS);
  const more = project.tech.length - chips.length;

  return (
    <Card
      href={`/work/${project.caseStudySlug}`}
      aria-labelledby={titleId}
      className="hairline-gradient group flex h-full flex-col overflow-hidden rounded-2xl bg-bg p-5 hover:border-accent/50 md:p-7"
    >
      <div className="flex flex-wrap gap-2">
        {pillar ? <Badge>{pillar.title}</Badge> : null}
        {(project.badges ?? []).map((b) => (
          <Badge key={b}>{b}</Badge>
        ))}
      </div>

      <h3 id={titleId} className="mt-5 font-display text-[20px] font-semibold leading-snug tracking-tight text-fg md:text-[22px]">
        {project.name}
      </h3>
      <p className="mt-1.5 text-sm">
        <span className="font-medium text-fg">{role.company}</span>{' '}
        <span className="whitespace-nowrap text-muted">
          <span aria-hidden="true">·</span> {roleDates(role)}
        </span>
      </p>

      <dl className="mt-6 space-y-4">
        <StoryRow label="Problem">{story.problem}</StoryRow>
        <StoryRow label="What I built">{story.built}</StoryRow>
        <StoryRow label="Result" strong>
          {story.result}
        </StoryRow>
      </dl>

      {/* Evidence, stack and cue sit at the bottom, so they line up across a row of cards. */}
      <div className="mt-auto pt-6">
        {metrics.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3">
            {metrics.map((m) => (
              <li key={m.label} className="rounded-xl border border-line bg-surface-2 p-4">
                <p className="font-display text-[32px] font-semibold leading-none tracking-tight text-accent tabular-nums">
                  {m.value}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-muted">{m.label}</p>
              </li>
            ))}
          </ul>
        ) : null}

        {outcomes.length > 0 ? (
          <ul className="space-y-3 rounded-xl border border-line bg-surface-2 p-4">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-[15px] leading-snug text-fg">
                <Check aria-hidden="true" size={20} strokeWidth={1.5} className="mt-px shrink-0 text-accent" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
          {chips.map((t) => (
            <li key={t}>
              <Chip className="px-2.5 py-0.5 text-[13px]">{t}</Chip>
            </li>
          ))}
          {more > 0 ? (
            <li>
              <Chip className="px-2.5 py-0.5 text-[13px]">
                <span aria-hidden="true">+{more}</span>
                <span className="sr-only">{more} more</span>
              </Chip>
            </li>
          ) : null}
        </ul>

        {/* Visual affordance only; the card itself is the link. */}
        <span
          aria-hidden="true"
          className={cn(
            'mt-6 flex w-fit items-center gap-1.5 text-sm font-medium text-accent group-hover:text-accent-strong',
            colorTransition,
          )}
        >
          Read case study
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Card>
  );
}

function OpenSource() {
  return (
    <div className="mt-14 md:mt-16">
      <h3 id="open-source-title" className={eyebrow}>
        Open source (GitHub)
      </h3>
      <ul aria-labelledby="open-source-title" className="mt-4 grid gap-4 md:grid-cols-3">
        {profile.openSource.map((repo) => (
          <li key={repo.href} className="flex flex-col rounded-xl border border-line bg-bg p-5">
            <p className="font-display font-semibold text-fg">{repo.name}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{repo.description}</p>
            <a
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                '-mx-1 mt-auto inline-flex w-fit items-center gap-2 rounded-sm px-1 pb-1 pt-4 text-sm font-medium text-fg hover:text-accent',
                colorTransition,
                focusRing,
              )}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">: {repo.name} (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SelectedWork() {
  return (
    <Section
      id="work"
      eyebrow="Case studies"
      title="Selected Work"
      intro="The problem, what I built, and what changed."
      tone="raised"
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {caseStudies().map((study) => (
          <li key={study.project.id}>
            <WorkCard study={study} />
          </li>
        ))}
      </ul>
      <OpenSource />
    </Section>
  );
}
