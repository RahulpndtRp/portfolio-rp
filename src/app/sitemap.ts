import type { MetadataRoute } from 'next';
import { caseStudies } from '@/content/selectors';
import { absoluteUrl } from '@/lib/site';

// Home, the experience page and the four case studies (spec §6.4); lastModified is the build date.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/experience'), lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...caseStudies().map(({ project }) => ({
      url: absoluteUrl(`/work/${project.caseStudySlug}`),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
