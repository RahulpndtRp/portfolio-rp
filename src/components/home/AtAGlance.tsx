import { glanceTiles } from '@/content/selectors';
import { Section } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

/** Five resume facts in one strip; values, labels and qualifiers come only from glanceTiles(). */
export function AtAGlance() {
  const tiles = glanceTiles();
  return (
    <Section id="impact" eyebrow="At a glance" title="Impact in numbers" tone="raised">
      {/* gap-px over a `line` background draws the dividers at every breakpoint. */}
      <ul role="list" className="hairline-gradient grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-5">
        {tiles.map((tile, i) => (
          <li
            key={tile.label}
            className={cn('bg-surface-2 p-5 md:p-6', i === tiles.length - 1 && tiles.length % 2 === 1 && 'col-span-2 lg:col-span-1')}
          >
            <p className="font-display text-[32px] font-semibold leading-none tracking-tight text-accent tabular-nums lg:text-[40px]">
              {tile.value}
            </p>
            <p className="mt-3 text-[15px] leading-snug text-fg">{tile.label}</p>
            {tile.qualifier ? <p className="mt-1.5 text-[13px] leading-snug text-muted">{tile.qualifier}</p> : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
