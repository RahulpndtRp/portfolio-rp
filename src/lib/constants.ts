// src/lib/constants.ts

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
    'Data Scientist Roles',
    'AI/ML Engineer Roles',
    'Generative AI / Agentic AI Engineer Roles',
    'LLM & RAG Engineering Roles'
];

export const CONTACT_TEXT = {
    title: 'Get In Touch',
    subtitle: 'Open to Data Scientist and AI/ML Engineer roles — I\'d be glad to hear from you.',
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
        subject: 'Job opportunity',
        message: 'Tell me about the role…'
    }
};
