import { profile } from '@/content/profile';
import { currentRole } from '@/content/selectors';
import { SITE_URL } from './site';

/** schema.org Person for the home page, built from profile.ts only (spec §6.4). Never includes a telephone. */
export function personJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.headline,
    worksFor: { '@type': 'Organization', name: currentRole().company },
    url: SITE_URL,
    sameAs: [profile.links.linkedin, profile.links.github],
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.institution },
    award: profile.awards.map((a) => a.title),
    knowsAbout: profile.pillars.map((p) => p.title),
  };
}

/** JSON for an inline <script type="application/ld+json">, with "<" escaped so no text can close the tag. */
export const jsonLdScript = (data: Record<string, unknown>) => JSON.stringify(data).replace(/</g, '\\u003c');
