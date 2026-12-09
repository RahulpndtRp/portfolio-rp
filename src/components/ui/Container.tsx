import type { ReactNode } from 'react';
import { clsx } from 'clsx';

/**
 * Plain `clsx`, not `cn`: client components (MobileNav) render Container too, and `cn` would pull
 * tailwind-merge into the browser bundle. So callers add layout classes; they never override these.
 */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx('mx-auto w-full max-w-[1120px] px-6', className)}>{children}</div>;
}
