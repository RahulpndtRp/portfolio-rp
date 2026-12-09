import type { ReactNode } from 'react';
import { clsx } from 'clsx';

/**
 * `wide` is the home bento width (also the header and footer); the default suits reading pages.
 * Plain `clsx`, not `cn`: client components (MobileNav) render Container too, and `cn` would pull
 * tailwind-merge into the browser bundle. So callers add layout classes; they never override these.
 */
export function Container({ children, className, wide }: { children: ReactNode; className?: string; wide?: boolean }) {
  return (
    <div className={clsx('mx-auto w-full', wide ? 'max-w-[1400px] px-4 sm:px-6' : 'max-w-[1120px] px-6', className)}>
      {children}
    </div>
  );
}
