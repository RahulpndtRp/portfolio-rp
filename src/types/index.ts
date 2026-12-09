// src/types/index.ts
export interface ProjectMetric {
    value: string;
    label: string;
}

export interface Project {
    id: string;
    title: string;
    organization: string;
    description: string;
    longDescription?: string;
    technologies: string[];
    category: 'Multi-Agent' | 'RAG Pipeline' | 'LLM Orchestration' | 'Full-Stack AI' | 'Enterprise AI' | 'NVIDIA Tech';
    githubUrl?: string;
    liveUrl?: string;
    imageUrl?: string;
    featured: boolean;
    metrics?: ProjectMetric[];
    highlights?: string[];
}

export interface Experience {
    id: string;
    title: string;
    company: string;
    duration: string;
    description: string[];
    technologies: string[];
    achievements?: string[];
}

export interface Education {
    id: string;
    degree: string;
    institution: string;
    duration: string;
    description?: string;
    relevantCourses?: string[];
}

export interface Skill {
    name: string;
    category: 'Generative AI' | 'LLMs' | 'Agentic AI' | 'Machine Learning' | 'Deep Learning' | 'NVIDIA Tech' | 'ML & DL Tools' | 'IDE/Build Tools' | 'Cloud Services' | 'Database' | 'Programming Languages/Frameworks';
}

export interface ContactForm {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface NavItem {
    label: string;
    href: string;
}

export interface Certification {
    id: string;
    name: string;
}

export interface Achievement {
    id: string;
    title: string;
    date: string;
    category: 'Hackathon';
}
