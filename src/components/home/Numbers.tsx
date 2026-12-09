import { Trophy } from 'lucide-react';
import { numberTiles, winsTile } from '@/content/selectors';

/**
 * Four number tiles and the warm hackathon tile; every value comes from numberTiles()/winsTile().
 * Phone and tablet: numbers 2 × 2, wins below. lg: four across, wins as a full-width band.
 * xl: one row, wins third (as in the approved mockup).
 */
export function Numbers() {
  const tiles = numberTiles();
  const wins = winsTile();
  const numberTile = (t: (typeof tiles)[number]) => (
    <li key={t.label} className="tile flex min-h-[150px] flex-col justify-between p-5 sm:p-6 lg:col-span-3 xl:col-span-2 xl:min-h-[200px] xl:p-7">
      <p className="text-rainbow inline-block self-start pb-1 font-display text-[44px] font-extrabold leading-none tracking-[-0.04em] tabular-nums sm:text-[56px] xl:text-[60px]">
        {t.value}
      </p>
      <p className="mt-3 text-[15px] leading-snug text-muted sm:text-base">{t.label}</p>
    </li>
  );

  return (
    <section id="impact" aria-labelledby="impact-title" className="scroll-mt-24">
      <h2 id="impact-title" className="sr-only">
        At a glance
      </h2>
      <ul role="list" className="grid grid-cols-2 gap-4 lg:grid-cols-12">
        {tiles.slice(0, 2).map(numberTile)}
        <li className="tile-warm order-last col-span-2 flex flex-col justify-center p-6 sm:p-7 lg:col-span-12 xl:order-none xl:col-span-4">
          <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] sm:text-[13px]">
            <Trophy aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
            {`${wins.value} ${wins.label}`}
          </p>
          <ul role="list" className="mt-3 flex flex-col gap-x-8 gap-y-1 lg:flex-row xl:flex-col">
            {wins.wins.map((w) => (
              <li key={w.event} className="font-display text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-[27px]">
                {`${w.event} ${w.year}`}
              </li>
            ))}
          </ul>
        </li>
        {tiles.slice(2).map(numberTile)}
      </ul>
    </section>
  );
}
