import type { ReactNode } from 'react';

/** Small pill for a project's pillar and for extra badges such as "NVIDIA stack". */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-accent-2">
      {children}
    </span>
  );
}
