import { profile } from './profile';
import type { Metric, NumberTile, Role, WorkProject } from './types';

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

const allProjects = (): WorkProject[] => profile.roles.flatMap((r) => r.projects);

// The four home numbers tiles: breadth first (career length, project count), then the two strongest resume
// metrics from different employers. Every value comes from the profile; the project count is derived.
export function numberTiles(): NumberTile[] {
  const carriers = findMetric('insurance-pdf-autofill', 'insurance carriers');
  const autofill = findMetric('insurance-pdf-autofill', 'PDF auto-fill');
  const effort = findMetric('legacy-modernization-agentic-platform', 'dependency analysis');
  return [
    { value: profile.yearsOfExperience, label: 'years building AI systems' },
    // Derived: the count of resume projects, which run from a recommendation engine to agentic platforms.
    { value: String(allProjects().length), label: 'projects, from recommenders to AI agents', derived: true },
    { value: carriers.value, label: `${carriers.label}, ${autofill.value} accuracy` },
    { value: effort.value, label: effort.label },
  ];
}

export type WinsTile = { value: string; label: string; wins: { event: string; year: string }[] };

// The warm hackathon tile: "2×" is the count of profile.awards; event names drop the trailing "Hackathon".
export function winsTile(): WinsTile {
  return {
    value: `${profile.awards.length}×`,
    label: 'Hackathon winner',
    wins: profile.awards.map((a) => ({ event: a.event.replace(/ Hackathon$/, ''), year: a.year })),
  };
}

export type ProofRow = { id: string; name: string; result: string; href: string };

// Home "Proof" list: the case studies (linked to their page) then the projects without one (linked to their
// entry on /experience), each with one result line from the profile.
export function proofRows(): ProofRow[] {
  const studies = caseStudies().map(({ project }) => {
    if (!project.proof) throw new Error(`case study ${project.id} has no proof line`);
    return { id: project.id, name: project.shortName ?? project.name, result: project.proof, href: `/work/${project.caseStudySlug}` };
  });
  const others = allProjects()
    .filter((p) => !p.caseStudySlug)
    .map((p) => {
      if (!p.highlight) throw new Error(`project ${p.id} has no highlight`);
      return { id: p.id, name: p.shortName ?? p.name, result: p.highlight, href: `/experience#${p.id}` };
    });
  return [...studies, ...others];
}

/** "May 2024" -> "2024"; "Present" -> "now". */
const yearOf = (date: string) => (date === 'Present' ? 'now' : (date.match(/\d{4}/)?.[0] ?? date));

// The Career tile: each employer with its years, most recent first (profile.roles order).
export function careerRows(): { id: string; company: string; years: string }[] {
  return profile.roles.map((r) => ({ id: r.id, company: r.company, years: `${yearOf(r.start)} – ${yearOf(r.end)}` }));
}

const COUNT_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];

// The /experience page's one line: the number of roles (derived) and the year the earliest one started.
export function experienceIntro(): string {
  const count = profile.roles.length;
  const first = profile.roles[profile.roles.length - 1];
  const word = COUNT_WORDS[count] ?? String(count);
  return `${word} ${count === 1 ? 'role' : 'roles'} since ${yearOf(first.start)} — every project, in detail.`;
}

export type RoleScope = { pillars: string[]; tools: string[] };

// A role's scope on /experience, derived only from its projects: the capability pillars they prove, and up to
// four of those pillars' tools that appear in the role's tech (taken in turn from each pillar).
export function roleScope(role: Role): RoleScope {
  const ids = [...new Set(role.projects.flatMap((p) => (p.pillar ? [p.pillar] : [])))];
  const pillars = ids.map((id) => profile.pillars.find((p) => p.id === id)).filter((p) => p !== undefined);
  const tech = new Set(role.projects.flatMap((p) => p.tech));
  const queues = pillars.map((p) => p.tools.filter((t) => tech.has(t)));
  const tools: string[] = [];
  for (let i = 0; tools.length < 4 && queues.some((q) => i < q.length); i++) {
    for (const q of queues) if (i < q.length && !tools.includes(q[i]) && tools.length < 4) tools.push(q[i]);
  }
  return { pillars: pillars.map((p) => p.title), tools };
}
