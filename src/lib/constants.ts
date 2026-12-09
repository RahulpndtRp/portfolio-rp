// src/lib/constants.ts

// Import professional data
import { professionalHighlights } from '@/data/professional';

export const SITE_CONFIG = {
    brandName: 'Rahul Pandey',
    name: 'Rahul Pandey - Data Scientist Portfolio',
    title: 'Rahul Pandey | Data Scientist — Generative & Agentic AI',
    description: 'Data Scientist with 5+ years of experience building Generative AI, Agentic AI and RAG systems. Winner of the NVIDIA AI NIM Hackathon at the NVIDIA AI Summit 2024.',
    url: 'https://www.rahulpandey.xyz',
    links: {
        github: 'https://github.com/RahulpndtRp',
        linkedin: 'https://www.linkedin.com/in/rp-rahulpandey/',
        email: 'pyrahulpndt@gmail.com'
    }
};

export const NAV_ITEMS = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
    { label: 'Resume', href: '#resume' }
];

export const SOCIAL_LINKS = [
    {
        name: 'GitHub',
        url: SITE_CONFIG.links.github,
        icon: 'Github'
    },
    {
        name: 'LinkedIn',
        url: SITE_CONFIG.links.linkedin,
        icon: 'Linkedin'
    },
    {
        name: 'Email',
        url: `mailto:${SITE_CONFIG.links.email}`,
        icon: 'Mail'
    }
];

export const ANIMATION_VARIANTS = {
    fadeIn: {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    },
    slideIn: {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 }
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 }
    },
    stagger: {
        visible: {
            transition: {
                staggerChildren: 0.1
            }
        }
    }
};

// Heading colours for skill categories (keys match src/data/skills.ts)
export const TECH_CATEGORIES = {
    'Generative AI': '#00D4FF',
    'LLMs': '#6366F1',
    'Agentic AI': '#00D4FF',
    'Machine Learning': '#6366F1',
    'Deep Learning': '#00D4FF',
    'NVIDIA Tech': '#6366F1',
    'ML & DL Tools': '#00D4FF',
    'IDE/Build Tools': '#6366F1',
    'Cloud Services': '#00D4FF',
    'Database': '#6366F1',
    'Programming Languages/Frameworks': '#00D4FF'
};

export const CONTACT_INFO = {
    email: {
        label: 'Email',
        value: 'pyrahulpndt@gmail.com',
        display: 'pyrahulpndt@gmail.com'
    },
    github: {
        label: 'GitHub',
        value: 'https://github.com/RahulpndtRp',
        display: '@RahulpndtRp'
    },
    linkedin: {
        label: 'LinkedIn',
        value: 'https://www.linkedin.com/in/rp-rahulpandey/',
        display: '@rp-rahulpandey'
    },
    location: {
        label: 'Location',
        value: '#',
        display: 'India (Remote Available)'
    }
};

export const OPPORTUNITIES = [
    'AI/ML Engineering Roles',
    'Generative AI Consulting',
    'RAG & LLM Implementation',
    'Multi-Agent System Development',
    'NVIDIA Tech Integration',
    'Real-time AI Systems',
    'Enterprise AI Architecture',
    'Speaking & Technical Workshops'
];

export const CONTACT_TEXT = {
    title: 'Get In Touch',
    subtitle: 'Interested in collaborating on AI projects or discussing opportunities? Let\'s build something amazing together.',
    connectTitle: 'Let\'s Connect',
    opportunitiesTitle: 'Open for Opportunities',
    formTitle: 'Send a Message'
};

export const FORM_CONFIG = {
    formspreeId: 'https://formspree.io/f/xrbkgagq',
    thankYouMessage: 'Thank you for your message! I\'ll get back to you soon.',
    placeholders: {
        name: 'Your Name',
        email: 'your@email.com',
        subject: 'Project Collaboration',
        message: 'Tell me about your project or opportunity...'
    }
};

// Export professional data for components
export const PROFESSIONAL_HIGHLIGHTS = professionalHighlights;
