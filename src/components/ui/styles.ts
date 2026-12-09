// Shared class strings for the Phase 2 design system.

/**
 * Visible keyboard focus ring for every interactive element.
 * Outline style is set via an arbitrary property: tailwind-merge v3 follows Tailwind v4
 * semantics and would drop Tailwind 3's `outline` (style: solid) as a conflict of `outline-2`.
 */
export const focusRing =
  'focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

/** The only motion allowed: colour/border transitions, off under prefers-reduced-motion. */
export const colorTransition = 'transition-colors duration-150 motion-reduce:transition-none';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'md' | 'lg';

const buttonBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium disabled:pointer-events-none disabled:opacity-50';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-strong',
  secondary: 'border border-line-strong text-fg hover:border-accent',
  ghost: 'text-muted hover:text-fg',
};

const buttonSizes: Record<ButtonSize, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

/**
 * Button classes as a plain string (no class merging). Client components use this rather than
 * <Button>, so tailwind-merge (Button's `cn`) stays out of the browser bundle.
 */
export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md') =>
  [buttonBase, buttonVariants[variant], buttonSizes[size], colorTransition, focusRing].join(' ');
