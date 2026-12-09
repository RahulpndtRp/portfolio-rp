import type { ReactNode } from 'react';
import type { SectionId } from '@/components/site/nav';
import { Container } from './Container';

interface SectionProps {
  id: SectionId;
  title: string;
  intro?: string;
  children: ReactNode;
}

export function Section({ id, title, intro, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <div className="mb-10 md:mb-12">
          <h2 id={titleId} className="text-3xl font-semibold tracking-tight text-fg">
            {title}
          </h2>
          {intro ? <p className="mt-4 max-w-[70ch] text-base text-muted md:text-lg">{intro}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
