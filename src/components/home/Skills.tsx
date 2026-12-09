import { Fragment } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { profile } from '@/content/profile';
import { coreStack } from '@/content/selectors';
import type { WorkProject } from '@/content/types';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';
import { PILLAR_ICONS } from './Capabilities';

/** A project name in a "Used in" line: links to its case study when it has one, plain text otherwise. */
function ProjectName({ project }: { project: WorkProject }) {
  const name = project.shortName ?? project.name;
  if (!project.caseStudySlug) return <span className="text-fg/80">{name}</span>;
  return (
    <Link
      href={`/work/${project.caseStudySlug}`}
      className={cn('rounded-sm text-fg/90 underline decoration-line-strong/60 underline-offset-[3px] hover:text-fg hover:decoration-accent', colorTransition, focusRing)}
    >
      {name}
    </Link>
  );
}

/** Core stack by capability pillar (each tool with the projects that used it), then the full resume list behind <details>. */
export function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills" intro="The core stack behind each capability, and where I used it." tone="raised">
      <ul role="list" className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {coreStack().map(({ pillar, items }) => {
          const Icon = PILLAR_ICONS[pillar.icon];
          return (
            <li key={pillar.id} className="border-t border-line pt-5">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold leading-snug text-fg">
                <Icon aria-hidden="true" size={18} strokeWidth={1.75} className="shrink-0 text-accent" />
                {pillar.title}
              </h3>
              <ul role="list" className="mt-4 space-y-3 sm:mt-5 sm:space-y-4" aria-label={`${pillar.title} core tools`}>
                {items.map(({ name, usedIn }) => (
                  <li key={name} className="grid grid-cols-[8.75rem_1fr] items-start gap-x-3 sm:block">
                    <Chip className="justify-self-start border-line-strong/50 bg-surface-2 px-2.5 py-0.5 text-[14px] font-medium text-fg">{name}</Chip>
                    {usedIn.length > 0 ? (
                      <p className="pt-[3px] text-[13px] leading-snug text-muted sm:mt-1.5 sm:pt-0">
                        Used in:{' '}
                        {usedIn.map((project, i) => (
                          <Fragment key={project.id}>
                            {i > 0 ? ', ' : null}
                            <ProjectName project={project} />
                          </Fragment>
                        ))}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <details className="group mt-14 md:mt-16">
        <summary
          className={cn(
            'flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg border border-line bg-bg/40 px-5 py-4 text-base font-medium text-fg hover:border-line-strong [&::-webkit-details-marker]:hidden',
            colorTransition,
            focusRing,
          )}
        >
          <span>{`Full skills list (${profile.skills.length} groups)`}</span>
          <span aria-hidden="true" className="flex items-center gap-2 text-sm font-normal text-muted">
            <span className="group-open:hidden">Show</span>
            <span className="hidden group-open:inline">Hide</span>
            <ChevronDown size={18} strokeWidth={1.75} className="group-open:rotate-180" />
          </span>
        </summary>
        <dl className="mt-6 border-t border-line">
          {profile.skills.map((group) => (
            <div key={group.label} className="grid gap-3 border-b border-line py-5 md:grid-cols-12 md:gap-6">
              <dt className="text-base font-semibold text-muted md:col-span-3">{group.label}</dt>
              <dd className="md:col-span-9">
                <ul role="list" className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </Section>
  );
}
