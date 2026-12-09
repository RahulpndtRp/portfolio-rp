import { ArrowRight } from 'lucide-react';
import { profile } from '@/content/profile';
import { caseStudies, roleDates, type CaseStudy } from '@/content/selectors';
import { GitHubIcon } from '@/components/icons';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

const MAX_CARD_METRICS = 2;
const MAX_CARD_CHIPS = 5;

/** One case-study card. The whole card is the link, so nothing inside it is interactive. */
function WorkCard({ study }: { study: CaseStudy }) {
  const { project, role } = study;
  const titleId = `work-${project.id}-title`;
  const metrics = project.metrics.slice(0, MAX_CARD_METRICS);
  const outcomes = metrics.length === 0 ? project.outcomes.slice(0, MAX_CARD_METRICS) : [];
  const chips = project.tech.slice(0, MAX_CARD_CHIPS);
  const more = project.tech.length - chips.length;

  return (
    <Card href={`/work/${project.caseStudySlug}`} aria-labelledby={titleId} className="group flex h-full flex-col">
      <h3 id={titleId} className="text-lg font-semibold tracking-tight text-fg md:text-xl">
        {project.name}
      </h3>
      <p className="mt-1.5 text-sm md:text-base">
        <span className="font-medium text-fg">{role.company}</span>{' '}
        <span className="whitespace-nowrap text-muted">
          <span aria-hidden="true">·</span> {roleDates(role)}
        </span>
      </p>
      <p className="mt-4 text-base text-muted">{project.summary}</p>

      {metrics.length > 0 ? (
        <ul className="mt-6 grid grid-cols-2 gap-4">
          {metrics.map((m) => (
            <li key={m.label}>
              <p className="text-2xl font-semibold tabular-nums text-fg">{m.value}</p>
              <p className="mt-1 text-sm text-muted">{m.label}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {outcomes.length > 0 ? (
        <ul className="mt-6 space-y-2 text-sm text-fg md:text-base">
          {outcomes.map((o) => (
            <li key={o} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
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

      {/* Visual affordance only; the card itself is the link. */}
      <span
        aria-hidden="true"
        className={cn('mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-fg group-hover:text-accent', colorTransition)}
      >
        Read case study
        <ArrowRight className="h-4 w-4" />
      </span>
    </Card>
  );
}

function OpenSource() {
  return (
    <div className="mt-16 md:mt-20">
      <h3 id="open-source-title" className="text-xl font-semibold tracking-tight text-fg">
        Open source
      </h3>
      <ul aria-labelledby="open-source-title" className="mt-6 grid gap-4 md:grid-cols-3">
        {profile.openSource.map((repo) => (
          <li key={repo.href} className="flex flex-col rounded-lg border border-line p-5">
            <p className="font-medium text-fg">{repo.name}</p>
            <p className="mt-2 text-sm text-muted">{repo.description}</p>
            <a
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                '-mx-1 mt-auto inline-flex w-fit items-center gap-2 rounded-sm px-1 pt-4 pb-1 text-sm font-medium text-fg hover:text-accent',
                colorTransition,
                focusRing,
              )}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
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
    <Section id="work" eyebrow="Selected work" title="Selected Work" intro="Problems I've solved, and what changed.">
      <ul className="grid gap-6 md:grid-cols-2">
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
