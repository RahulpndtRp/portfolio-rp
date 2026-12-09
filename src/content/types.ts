// Shapes of the single source of portfolio facts (src/content/profile.ts).
export interface Metric { value: string; label: string }

// Problem -> What I built -> Result card copy (required on case-study projects, enforced by tests).
export interface StoryFields { problem: string; built: string; result: string }

// A capability group with a plain-English line (no numbers), the projects that prove it and 4 tools.
export interface Pillar {
  id: 'agentic' | 'rag-llm' | 'applied-ml' | 'mlops';
  title: string;
  line: string;
  icon: 'Bot' | 'DatabaseZap' | 'Brain' | 'Rocket';
  evidence: string[]; // WorkProject ids
  tools: string[]; // exactly 4
}

export interface GlanceTile { value: string; label: string; qualifier?: string }

export interface DiagramNode { id: string; label: string; caption?: string }

// Ordered stages; a stage with more than one node runs its nodes in parallel.
export interface Diagram { title: string; steps: DiagramNode[][]; rail?: string }

export interface WorkProject {
  id: string;
  name: string;
  /** Compact name (<= 32 chars) for dense lists such as the capability pillars. */
  shortName?: string;
  /** One-line result for projects without a case study (home timeline); numbers verbatim from a bullet. */
  highlight?: string;
  summary: string;
  overview: string;
  bullets: string[];
  tech: string[];
  metrics: Metric[];
  outcomes: string[];
  caseStudySlug?: string;
  story?: StoryFields;
  pillar?: Pillar['id'];
  badges?: string[];
  diagram?: Diagram;
}

export interface Role { id: string; company: string; title: string; start: string; end: string; projects: WorkProject[] }

export interface SkillGroup { label: string; items: string[] }

export interface Award { title: string; event: string; year: string }

export interface Education { degree: string; institution: string; start: string; end: string }

export interface OpenSourceRepo { name: string; description: string; href: string; tech: string[] }

export interface Profile {
  name: string;
  headline: string;
  title: string;
  tagline: string;
  summary: string;
  /** The hero's one-liner: the summary's first sentence, condensed, keeping "5+ years". */
  heroSummary: string;
  yearsOfExperience: string;
  location: string;
  email: string;
  siteUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  links: { linkedin: string; github: string };
  roles: Role[];
  skills: SkillGroup[];
  awards: Award[];
  certifications: string[];
  education: Education;
  openSource: OpenSourceRepo[];
  pillars: Pillar[];
}
