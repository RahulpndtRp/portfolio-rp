import { ArrowDown, Bot, Database, MessagesSquare, Rocket, Sparkles, TrendingUp, type LucideIcon } from 'lucide-react';
import { profile } from '@/content/profile';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

// Presentation only: an icon and a gradient chip per area (decorative, aria-hidden).
const LOOK: Record<string, { icon: LucideIcon; chip: string }> = {
  'machine-learning': { icon: TrendingUp, chip: 'from-[#7C3AED] to-[#EC4899]' },
  'deep-learning-nlp': { icon: MessagesSquare, chip: 'from-[#0891B2] to-[#7C3AED]' },
  'generative-ai-llms': { icon: Sparkles, chip: 'from-[#DB2777] to-[#F59E0B]' },
  'agentic-ai': { icon: Bot, chip: 'from-[#059669] to-[#0891B2]' },
  'mlops-cloud': { icon: Rocket, chip: 'from-[#2563EB] to-[#06B6D4]' },
  'data-vector-dbs': { icon: Database, chip: 'from-[#9333EA] to-[#2563EB]' },
};

const COUNT_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

/** "What I know": the main section. One tile per resume skill area: label, plain-English title, one line of tools. */
export function Expertise() {
  const areas = profile.expertise;
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="reveal scroll-mt-24 pt-10 md:pt-14">
      <div className="flex flex-col gap-4 px-1 pb-6 sm:flex-row sm:items-end sm:justify-between md:px-2">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]">What I know</p>
          <h2 id="expertise-title" className="mt-3 font-display text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] text-fg sm:text-[40px]">
            {`${COUNT_WORDS[areas.length] ?? areas.length} areas, one data scientist.`}
          </h2>
        </div>
        <a
          href={profile.resumeUrl}
          download={profile.resumeFileName}
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full py-1 text-[15px] font-semibold text-muted underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-accent sm:self-auto',
            colorTransition,
            focusRing,
          )}
        >
          Full skills list in the résumé
          <ArrowDown aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>

      <ul role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {areas.map((area) => {
          const look = LOOK[area.id];
          const Icon = look?.icon ?? Sparkles;
          return (
            <li key={area.id} className="tile flex flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <p className="pt-1 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]">{area.label}</p>
                <span
                  aria-hidden="true"
                  className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg shadow-black/20', look?.chip)}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] text-fg sm:text-[27px]">{area.title}</h3>
              <ul role="list" aria-label={`${area.label} tools`} className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">
                {area.tools.map((tool, i) => (
                  <li key={tool} className="inline">
                    {/* A no-break space keeps the dot with the tool before it; the space after it is the line break. */}
                    {i > 0 ? <span aria-hidden="true" className="text-line-strong">{'\u00A0· '}</span> : null}
                    <span className="whitespace-nowrap">{tool}</span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
