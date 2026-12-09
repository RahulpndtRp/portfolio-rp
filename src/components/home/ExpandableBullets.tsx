'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

interface ExpandableBulletsProps {
  /** Unique per page (derive from the project id); used for the hidden list's id. */
  id: string;
  bullets: string[];
  /** How many bullets show before "Show all". Bullets are ordered strongest first. */
  visible?: number;
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-muted" />
      <span>{text}</span>
    </li>
  );
}

const listClass = 'space-y-2.5 text-base text-fg md:text-[17px] md:leading-relaxed';

/**
 * Every bullet is in the server HTML. The ones past `visible` sit in a list with the
 * `hidden` attribute, which the button toggles inline (no modal, no animation).
 */
export function ExpandableBullets({ id, bullets, visible = 3 }: ExpandableBulletsProps) {
  const [open, setOpen] = useState(false);
  const shown = bullets.slice(0, visible);
  const rest = bullets.slice(visible);
  const restId = `${id}-more`;

  return (
    <div className="max-w-[70ch]">
      <ul className={listClass}>
        {shown.map((b) => (
          <Bullet key={b} text={b} />
        ))}
      </ul>
      {rest.length > 0 ? (
        <>
          <ul id={restId} hidden={!open} className={cn(listClass, 'mt-2.5')}>
            {rest.map((b) => (
              <Bullet key={b} text={b} />
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={restId}
            onClick={() => setOpen((o) => !o)}
            className={cn(
              '-mx-1 mt-3 inline-flex items-center gap-1.5 rounded-sm px-1 py-1 text-sm font-medium text-accent hover:text-accent-strong',
              colorTransition,
              focusRing,
            )}
          >
            {open ? 'Show fewer' : `Show all ${bullets.length}`}
            {open ? (
              <ChevronUp aria-hidden="true" className="h-4 w-4" />
            ) : (
              <ChevronDown aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </>
      ) : null}
    </div>
  );
}
