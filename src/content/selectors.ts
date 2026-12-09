import { profile } from './profile';
import type { Role, WorkProject } from './types';

export type CaseStudy = { project: WorkProject; role: Role };

// Case-study order on the site; each slug maps to exactly one resume project.
const CASE_STUDY_ORDER = [
  'legacy-modernization-agentic-platform',
  'devops-self-healing-ai',
  'avatar-conversational-advisor',
  'insurance-pdf-autofill',
] as const;

export function currentRole(): Role {
  const role = profile.roles.find((r) => r.end === 'Present');
  if (!role) throw new Error('profile has no current role');
  return role;
}

export function roleDates(role: Role): string {
  return `${role.start} – ${role.end}`;
}

export function caseStudies(): CaseStudy[] {
  return CASE_STUDY_ORDER.map((slug) => {
    for (const role of profile.roles) {
      const project = role.projects.find((p) => p.caseStudySlug === slug);
      if (project) return { project, role };
    }
    throw new Error(`no project for case study slug: ${slug}`);
  });
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies().find((c) => c.project.caseStudySlug === slug);
}

export function adjacentCaseStudies(slug: string): { prev?: CaseStudy; next?: CaseStudy } {
  const all = caseStudies();
  const i = all.findIndex((c) => c.project.caseStudySlug === slug);
  if (i === -1) return {};
  return { prev: all[i - 1], next: all[i + 1] };
}
