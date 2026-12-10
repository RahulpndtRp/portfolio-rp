// Home-page section ids. `top` is the hero and `expertise` is "What I know"; neither is in the nav.
export type SectionId = 'top' | 'expertise' | 'work' | 'contact';

export type NavItem = {
  label: string;
  href: string;
  /** The home section the link scrolls to, if any. */
  section?: SectionId;
  /** Routes this item stands for: on them its link is aria-current="page". */
  pages?: RegExp;
};

/** Header nav (v3 direction): Work · Experience · Contact. Hash links are root-relative so they work from every page. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '/#work', section: 'work', pages: /^\/work\// },
  { label: 'Experience', href: '/experience', pages: /^\/experience\/?$/ },
  { label: 'Contact', href: '/#contact', section: 'contact' },
];

/** "page" when the current route belongs to the item (Experience on /experience, Work on /work/*). */
export const pageCurrent = (item: NavItem, pathname: string | null): 'page' | undefined =>
  pathname && item.pages?.test(pathname) ? 'page' : undefined;
