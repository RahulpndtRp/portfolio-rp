// Home-page section ids. `impact` (At-a-glance) and `capabilities` (What I do) are
// page sections that are deliberately not in the nav.
export type SectionId =
  | 'impact'
  | 'capabilities'
  | 'work'
  | 'experience'
  | 'skills'
  | 'achievements'
  | 'contact';

/** Header nav, v2 order (spec §6.3a): Work · Experience · Skills · Achievements · Contact. */
export const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

/** Links are root-relative (`/#id`) so they also work from /work/* pages. */
export const navHref = (id: SectionId) => `/#${id}`;
