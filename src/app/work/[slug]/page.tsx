import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy } from '@/content/selectors';
import { CaseStudy } from '@/components/work/CaseStudy';

type Params = Promise<{ slug: string }>;

// Only the four case studies exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies().map(({ project }) => ({ slug: project.caseStudySlug as string }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.project.name} — Rahul Pandey`;
  const description = study.project.summary;
  const url = `/work/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, siteName: 'Rahul Pandey' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudy study={study} />;
}
