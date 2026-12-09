import Link from 'next/link';
import { Bot, Brain, DatabaseZap, Rocket, type LucideIcon } from 'lucide-react';
import { pillarProjects } from '@/content/selectors';
import { profile } from '@/content/profile';
import type { Pillar } from '@/content/types';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

export const PILLAR_ICONS: Record<Pillar['icon'], LucideIcon> = { Bot, DatabaseZap, Brain, Rocket };

/** Four plain-English capability pillars; titles, lines, evidence and tools come only from profile.pillars. */
export function Capabilities() {
  return (
    <Section
      id="capabilities"
      eyebrow="What I do"
      title="Capabilities"
      intro="Four areas I work in, and where I've proven them."
    >
      <ul role="list" className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {profile.pillars.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.icon];
          const titleId = `pillar-${pillar.id}`;
          const provenId = `pillar-${pillar.id}-proven`;
          return (
            <li key={pillar.id} className="flex">
              <Card className="flex w-full flex-col">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-surface-2 text-accent">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
                </span>
                <h3 id={titleId} className="mt-5 font-display text-[20px] font-semibold leading-snug text-fg">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{pillar.line}</p>
                <p id={provenId} className="mt-5 text-xs font-medium uppercase tracking-[0.08em] text-accent-2">
                  Proven in
                </p>
                {/* Named "<pillar> Proven in", like the tools list below ("<pillar> tools"). */}
                <ul role="list" aria-labelledby={`${titleId} ${provenId}`} className="mt-2 space-y-1.5 text-[15px] leading-snug">
                  {pillarProjects(pillar.id).map((p) => (
                    <li key={p.id}>
                      {p.caseStudySlug ? (
                        <Link
                          href={`/work/${p.caseStudySlug}`}
                          className={cn('rounded-sm text-fg underline decoration-line underline-offset-4 hover:decoration-accent', colorTransition, focusRing)}
                        >
                          {p.shortName ?? p.name}
                        </Link>
                      ) : (
                        <span className="text-fg">{p.shortName ?? p.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <ul role="list" className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={`${pillar.title} tools`}>
                  {pillar.tools.map((tool) => (
                    <li key={tool}>
                      <Chip className="px-2.5 py-0.5 text-[13px]">{tool}</Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
