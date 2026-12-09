import { profile } from '@/content/profile';

/** Canonical origin: canonical links, og:url, sitemap, robots and JSON-LD always use the custom domain. */
export const SITE_URL = profile.siteUrl;

/**
 * Base for resolving relative metadata URLs such as the generated og:image (spec §6.4).
 * NEXT_PUBLIC_SITE_URL lets a deployment point it elsewhere; it falls back to the custom domain.
 */
export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || profile.siteUrl);

/** Absolute URL on the custom domain for a site path ('/' or '/work/slug'). */
export const absoluteUrl = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

export const SITE_TITLE = `${profile.name} — Data Scientist, Generative & Agentic AI`;
