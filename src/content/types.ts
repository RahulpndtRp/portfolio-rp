// Shapes of the single source of portfolio facts (src/content/profile.ts).
export interface Metric { value: string; label: string }

export interface WorkProject {
  id: string;
  name: string;
  summary: string;
  overview: string;
  bullets: string[];
  tech: string[];
  metrics: Metric[];
  outcomes: string[];
  caseStudySlug?: string;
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
}
