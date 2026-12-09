import { profile } from './profile';
import type { GlanceTile, Metric, Pillar, Role, WorkProject } from './types';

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

function findProject(id: string): WorkProject {
  for (const role of profile.roles) {
    const project = role.projects.find((p) => p.id === id);
    if (project) return project;
  }
  throw new Error(`no project with id: ${id}`);
}

// Looks a metric up by a phrase in its label, so tile numbers always come from profile data.
function findMetric(projectId: string, labelPhrase: string): Metric {
  const metric = findProject(projectId).metrics.find((m) => m.label.includes(labelPhrase));
  if (!metric) throw new Error(`no metric "${labelPhrase}" on project ${projectId}`);
  return metric;
}

// The five at-a-glance tiles, every value derived from the profile.
export function glanceTiles(): GlanceTile[] {
  const vb6 = findMetric('legacy-modernization-agentic-platform', 'VB6');
  const effort = findMetric('legacy-modernization-agentic-platform', 'dependency analysis');
  const carriers = findMetric('insurance-pdf-autofill', 'insurance carriers');
  const autofill = findMetric('insurance-pdf-autofill', 'PDF auto-fill');
  return [
    { value: profile.yearsOfExperience, label: 'years building GenAI, Agentic AI & RAG' },
    { value: vb6.value, label: vb6.label, qualifier: 'with logs & stored procedures, by AI agents' },
    { value: effort.value, label: effort.label, qualifier: 'in legacy modernization' },
    { value: carriers.value, label: carriers.label, qualifier: `PDF auto-fill at ${autofill.value} accuracy` },
    {
      value: `${profile.awards.length}×`,
      label: 'Hackathon winner',
      qualifier: profile.awards.map((a) => `${a.event.replace(/ Hackathon$/, '')} ${a.year}`).join(' · '),
    },
  ];
}

// Projects that prove a pillar, in the pillar's evidence order.
export function pillarProjects(pillarId: Pillar['id']): WorkProject[] {
  const pillar = profile.pillars.find((p) => p.id === pillarId);
  if (!pillar) throw new Error(`no pillar: ${pillarId}`);
  return pillar.evidence.map(findProject);
}
