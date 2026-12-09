'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { NAV_ITEMS, navHref, type SectionId } from './nav';

/**
 * Desktop primary nav. Marks the section currently in the upper part of the
 * viewport with aria-current="true" (IntersectionObserver; no scroll listeners).
 */
export function ActiveSectionNav({ className }: { className?: string }) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(NAV_ITEMS.find((item) => visible.has(item.id))?.id ?? null);
      },
      // A band just below the 64px header, covering the top ~40% of the viewport.
      { rootMargin: '-80px 0px -60% 0px' },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Primary" className={className}>
      <ul className="flex items-center gap-1">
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
