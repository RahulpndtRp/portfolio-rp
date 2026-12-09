import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile } from '@/content/profile';
import { caseStudies, roleDates, type CaseStudy } from '@/content/selectors';
import { GitHubIcon } from '@/components/icons';
import { Badge } from '@/components/ui/Badge';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

const MAX_CARD_CHIPS = 4;

// Number tokens with a unit suffix: ~70%, 500K+, 150+, 95%, 10x. Unlike the content test's NUMBER_TOKEN
// (profile.test.ts), the suffix is required, so bare numbers and years are never highlighted, and no word
// character or "." may come right before, so digits inside words ("VB6") are skipped. Separators sit only
// between digits. The capture group keeps the tokens when the text is split.
const NUMBER = /((?<![\w.])~?\d(?:[\d,.]*\d)?(?:K\+|%|\+|x(?![a-z])|×))/;

/** The text with every number token in accent display type, so results scan without separate tiles. */
function highlightNumbers(text: string): ReactNode[] {
  return text.split(NUMBER).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-display font-semibold text-accent tabular-nums">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

const eyebrow = 'text-xs font-medium uppercase tracking-[0.08em] text-accent-2';

/** One Problem / What I built / Result row: a 12px eyebrow over the text. */
function StoryRow({ label, children, strong = false }: { label: string; children: ReactNode; strong?: boolean }) {
  return (
    <div>
      <dt className={eyebrow}>{label}</dt>
      <dd className={cn('mt-1.5 text-[15px] leading-relaxed', strong ? 'text-fg' : 'text-muted')}>{children}</dd>
    </div>
  );
}

/**
 * One case-study card. The title is the only link and its ::after covers the card, so the whole card is
 * clickable while the link's name is just the title (its visible label: WCAG 2.5.3) and the card's lists and
 * text stay outside the link. Nothing else inside is interactive. The focus ring is drawn on the card.
 */
function WorkCard({ study }: { study: CaseStudy }) {
  const { project, role } = study;
  const story = project.story;
  if (!story) throw new Error(`case study ${project.id} has no story`);

  const titleId = `work-${project.id}-title`;
  const pillar = profile.pillars.find((p) => p.id === project.pillar);
  const chips = project.tech.slice(0, MAX_CARD_CHIPS);
  const more = project.tech.length - chips.length;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'hairline-gradient group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg p-5 hover:border-accent/50 md:p-7',
        'has-[a:focus-visible]:[outline-style:solid] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent',
        colorTransition,
      )}
    >
      <div className="flex flex-wrap gap-2">
        {pillar ? <Badge>{pillar.title}</Badge> : null}
        {(project.badges ?? []).map((b) => (
          <Badge key={b}>{b}</Badge>
        ))}
      </div>

      <h3 id={titleId} className="mt-5 font-display text-[20px] font-semibold leading-snug tracking-tight text-fg md:text-[22px]">
        <Link href={`/work/${project.caseStudySlug}`} className="outline-none after:absolute after:inset-0 after:content-['']">
          {project.name}
        </Link>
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
          {highlightNumbers(story.result)}
        </StoryRow>
      </dl>

      {/* Stack and cue sit at the bottom, so they line up across a row of cards. Metrics live on the case-study pages. */}
      <div className="mt-auto pt-6">
        <ul role="list" aria-label="Tech stack" className="flex flex-wrap gap-2">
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

        {/* Visual affordance only; the title link is stretched over the card. */}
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
    </article>
  );
}

function OpenSource() {
  return (
    <div className="mt-14 md:mt-16">
      <h3 id="open-source-title" className={eyebrow}>
        Open source (GitHub)
      </h3>
      <ul role="list" aria-labelledby="open-source-title" className="mt-4 grid gap-4 md:grid-cols-3">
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
      <ul role="list" className="grid gap-6 lg:grid-cols-2">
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
