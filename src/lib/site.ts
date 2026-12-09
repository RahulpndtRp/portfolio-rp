import { profile } from '@/content/profile';

/** Canonical origin: canonical links, og:url, sitemap, robots and JSON-LD always use the custom domain. */
export const SITE_URL = profile.siteUrl;

/**
 * Base for resolving relative metadata URLs such as the generated og:image / twitter:image.
 * Always the custom domain (spec §6.4); deliberately not overridable by environment variables,
 * so share images never resolve to a preview or vercel.app host.
 */
export const metadataBase = new URL(profile.siteUrl);

/** Absolute URL on the custom domain for a site path ('/' or '/work/slug'). */
export const absoluteUrl = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

export const SITE_TITLE = `${profile.name} — Data Scientist, Generative & Agentic AI`;
