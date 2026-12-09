import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { profile } from '@/content/profile';
import { careerRows, proofRows } from '@/content/selectors';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

const label = 'font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]';

/** "Claude Certified Architect – Foundations Certification" -> "Claude Certified Architect – Foundations" */
const shortCert = (name: string) => name.replace(/ Certification$/, '');

/**
 * Proof · selected work (compact: name + one result, each row a link to its detail page) beside the
 * Career tile (employers and years, linking to /experience) with the top certifications.
 */
export function Proof() {
  const rows = proofRows();
  const certs = profile.certifications;
  const shown = certs.slice(0, 2);
  return (
    <div className="reveal grid gap-4 lg:grid-cols-12">
      <section id="work" aria-labelledby="work-title" className="tile scroll-mt-24 p-6 sm:p-8 lg:col-span-8">
        <h2 id="work-title" className={label}>
          Proof · selected work
        </h2>
        <ul role="list" className="mt-4">
          {rows.map((row) => (
            <li key={row.id} className="border-t border-white/15">
              <Link
                href={row.href}
                className={cn(
                  'group -mx-3 flex flex-col gap-1 rounded-2xl px-3 py-4 hover:bg-white/[0.06] sm:flex-row sm:items-center sm:justify-between sm:gap-6',
                  colorTransition,
                  focusRing,
                )}
              >
                <span className="font-display text-lg font-bold leading-snug text-fg sm:shrink-0 sm:whitespace-nowrap sm:text-[19px]">{row.name}</span>
                {/* Separator for the link name: "<name>: <result>". */}
                <span className="sr-only">: </span>
                <span className="flex items-center gap-2 text-[15px] leading-snug text-muted sm:text-right sm:text-base">
                  {row.result}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-accent transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="career-title" className="tile flex flex-col p-6 sm:p-8 lg:col-span-4">
        <h2 id="career-title" className={label}>
          Career
        </h2>
        <ul role="list" className="mt-4 space-y-2">
          {careerRows().map((r, i) => (
            <li key={r.id} className="flex flex-wrap items-baseline gap-x-3">
              <span className={cn('font-display text-[26px] font-extrabold tracking-[-0.02em] sm:text-[28px]', i === 0 ? 'text-fg' : 'text-muted')}>
                {r.company}
              </span>
              <span className="text-base text-muted">{r.years}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/experience"
          className={cn(
            'mt-4 inline-flex items-center gap-1.5 self-start rounded-full py-1 text-[15px] font-semibold text-fg underline decoration-accent decoration-2 underline-offset-[6px] hover:text-accent',
            colorTransition,
            focusRing,
          )}
        >
          Full experience
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>

        <h3 className={cn(label, 'mt-8')}>Certified</h3>
        <ul role="list" className="mt-2 space-y-1 text-base leading-snug text-muted">
          {shown.map((c) => (
            <li key={c}>{shortCert(c)}</li>
          ))}
          {certs.length > shown.length ? (
            <li>
              <Link
                href="/experience#certifications"
                className={cn('rounded-sm text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent', colorTransition, focusRing)}
              >
                {`+ ${certs.length - shown.length} more`}
                <span className="sr-only"> certifications</span>
              </Link>
            </li>
          ) : null}
        </ul>
      </section>
    </div>
  );
}
