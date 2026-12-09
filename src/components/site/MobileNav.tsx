'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { NAV_ITEMS, navHref } from './nav';

const PANEL_ID = 'mobile-nav';

/**
 * Menu toggle and drop-down panel for < lg. The panel is positioned against the
 * sticky <header>, so this component must not sit inside another positioned element.
 * It lists only the nav sections; Download Resume stays a header button and is
 * never repeated here. The header's mail button is "Contact me", distinct from "Contact".
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label="Menu"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-fg hover:border-accent',
          colorTransition,
          focusRing,
        )}
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
      </button>

      <div id={PANEL_ID} hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-bg">
        <Container>
          <nav aria-label="Sections">
            <ul role="list" className="flex flex-col py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={navHref(item.id)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-md py-3 text-base text-fg hover:text-accent',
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
        </Container>
      </div>
    </div>
  );
}
