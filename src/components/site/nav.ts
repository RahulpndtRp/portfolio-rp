// Home-page section ids. `top` is the hero and `expertise` is "What I know"; neither is in the nav.
export type SectionId = 'top' | 'expertise' | 'work' | 'contact';

export type NavItem = { label: string; href: string; /** The home section the link scrolls to, if any. */ section?: SectionId };

/** Header nav (v3 direction): Work · Experience · Contact. Hash links are root-relative so they work from every page. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '/#work', section: 'work' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/#contact', section: 'contact' },
];
