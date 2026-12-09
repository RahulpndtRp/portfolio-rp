// Home-page sections, in final nav order:
// experience, work, skills, achievements, contact.
// Each section task inserts its own item at its position once the section exists.
export type SectionId = 'experience' | 'work' | 'skills' | 'achievements' | 'contact';

export const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

/** Links are root-relative (`/#id`) so they also work from /work/* pages. */
export const navHref = (id: SectionId) => `/#${id}`;
