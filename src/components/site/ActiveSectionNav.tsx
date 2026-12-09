'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { NAV_ITEMS, navHref, type SectionId } from './nav';

/** Fine thresholds, so the visible height of a tall section is re-measured as it scrolls through the band. */
const THRESHOLDS = Array.from({ length: 101 }, (_, i) => i / 100);

/**
 * Desktop primary nav. Marks the section that fills most of the upper part of the viewport with
 * aria-current="true" (IntersectionObserver; no scroll listeners). On a tie the later section wins,
 * so the item moves on as soon as the next section takes over the reading band.
 */
export function ActiveSectionNav({ className }: { className?: string }) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0) return;
    // Document order, whatever the nav order.
    targets.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

    // Visible height (px) of each section inside the band; absent = not visible.
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRect.height);
          else visible.delete(entry.target.id);
        }
        let best: SectionId | null = null;
        let bestHeight = -1;
        // `>=` over document order: the later section wins ties.
        for (const el of targets) {
          const height = visible.get(el.id);
          if (height !== undefined && height >= bestHeight) {
            best = el.id as SectionId;
            bestHeight = height;
          }
        }
        setActive(best);
      },
      // A band just below the 64px header, covering the top ~40% of the viewport.
      { rootMargin: '-80px 0px -60% 0px', threshold: THRESHOLDS },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Primary" className={className}>
      <ul role="list" className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <Link
              href={navHref(item.id)}
              aria-current={active === item.id ? 'true' : undefined}
              className={cn(
                // Active section: fg text plus a 2px accent underline, driven by aria-current.
                'rounded-md px-3 py-2 text-sm text-muted decoration-accent decoration-2 underline-offset-[10px] hover:text-fg aria-[current=true]:text-fg aria-[current=true]:underline',
                colorTransition,
                focusRing,
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
