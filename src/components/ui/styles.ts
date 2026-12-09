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
