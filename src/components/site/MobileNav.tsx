'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { NAV_ITEMS, pageCurrent } from './nav';

const PANEL_ID = 'mobile-nav';

/**
 * Menu toggle and drop-down panel for < lg. The panel is positioned against the
 * sticky <header>, so this component must not sit inside another positioned element.
 * It lists only the nav links; the résumé stays a header pill and is never repeated here.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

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
        className={clsx(
          'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white/[0.06] text-fg hover:border-accent',
          colorTransition,
          focusRing,
        )}
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
      </button>

      <div id={PANEL_ID} hidden={!open} className="absolute inset-x-0 top-full border-b border-white/10 bg-bg">
        <Container wide>
          <nav aria-label="Sections">
            <ul role="list" className="flex flex-col py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pageCurrent(item, pathname)}
                    onClick={() => setOpen(false)}
                    className={clsx(
                      'block rounded-full px-2 py-3 text-lg font-semibold text-fg decoration-accent decoration-2 underline-offset-8 hover:text-accent aria-[current]:underline',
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
