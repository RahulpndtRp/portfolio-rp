import type { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { colorTransition, focusRing } from './styles';

interface CardProps {
  href?: string;
  children: ReactNode;
  className?: string;
  /** For linked cards: name the link by its title instead of all of its text. */
  'aria-labelledby'?: string;
}

const base = 'block rounded-lg border border-line bg-surface p-6';

/** A bordered surface. With `href` it is a link whose border turns accent on hover; without it, it is static. */
export function Card({ href, children, className, 'aria-labelledby': labelledBy }: CardProps) {
  if (href) {
    return (
      <Link href={href} aria-labelledby={labelledBy} className={cn(base, 'hover:border-accent', colorTransition, focusRing, className)}>
        {children}
      </Link>
    );
  }
  return <div className={cn(base, className)}>{children}</div>;
}
