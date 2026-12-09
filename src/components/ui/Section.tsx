import type { ReactNode } from 'react';
import type { SectionId } from '@/components/site/nav';
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  id: SectionId;
  title: string;
  /** Short label above the title, written in sentence case (CSS uppercases it). */
  eyebrow?: string;
  intro?: string;
  /** `raised` paints the band in `surface` so the page alternates bg/surface (spec §6.3a). */
  tone?: 'base' | 'raised';
  children: ReactNode;
}

export function Section({ id, title, eyebrow, intro, tone = 'base', children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn('scroll-mt-20 py-20 md:py-28', tone === 'raised' && 'bg-surface')}
    >
      <Container className="reveal">
        <div className="mb-10 md:mb-12">
          {eyebrow ? (
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-accent-2">{eyebrow}</p>
          ) : null}
          <h2 id={titleId} className="font-display text-[28px] font-semibold leading-tight tracking-tight text-fg md:text-4xl">
            {title}
          </h2>
          {intro ? <p className="mt-4 max-w-[70ch] text-base text-muted md:text-lg">{intro}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
