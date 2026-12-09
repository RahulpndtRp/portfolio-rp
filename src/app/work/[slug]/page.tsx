import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy } from '@/content/selectors';
import { CaseStudy } from '@/components/work/CaseStudy';
import { profile } from '@/content/profile';
import { absoluteUrl } from '@/lib/site';

type Params = Promise<{ slug: string }>;

// Only the four case studies exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies().map(({ project }) => ({ slug: project.caseStudySlug as string }));
}

export async function generateMetadata({ params }: { params: Params }, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.project.name} — Rahul Pandey`;
  const description = study.project.summary;
  // Absolute on the custom domain, whatever metadataBase (NEXT_PUBLIC_SITE_URL) is.
  const url = absoluteUrl(`/work/${slug}`);
  // A page-level openGraph/twitter object replaces the root one, so carry the shared card from
  // app/opengraph-image.tsx over explicitly.
  const { openGraph, twitter } = await parent;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, siteName: profile.name, images: openGraph?.images },
    twitter: { card: 'summary_large_image', title, description, images: twitter?.images },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudy study={study} />;
}
