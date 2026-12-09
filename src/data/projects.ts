// src/data/projects.ts
// Work projects are copied from the current resume. Open-source projects carry
// plain descriptions only: no usage, accuracy, scale or cost claims.
import { Project } from '@/types';

export const projects: Project[] = [
    {
        id: 'legacy-modernization',
        title: 'Agentic AI Platform for Legacy Modernization & Workflow Intelligence',
        organization: 'Accenture',
        description: 'Agentic AI platform designed to accelerate legacy insurance application modernization by reverse engineering enterprise systems, extracting workflow intelligence, and enabling contextual business logic analysis through autonomous AI agents.',
        technologies: ['React', 'Python', 'LangChain', 'Google ADK', 'Amazon Bedrock', 'Aurora PostgreSQL', 'Jenkins', 'AWS'],
        category: 'Multi-Agent',
        featured: true,
        metrics: [
            { value: '500K+', label: 'lines of VB6 code analyzed' },
            { value: '50K+', label: 'workflow mappings generated' },
            { value: '1000+', label: 'application components and database entities' },
            { value: '~70%', label: 'less manual dependency analysis effort' }
        ],
        highlights: [
            'Developed AWS-hosted full-stack agentic AI platform using React, Python, LangChain, Google ADK, and Amazon Bedrock (Claude/OpenAI/Self-Hosted models).',
            'Built autonomous AI agents to analyze and process 500K+ lines of VB6 code, logs, stored procedures, and enterprise database interactions.',
            'Engineered automated pipelines generating 50K+ workflow mappings and dependency relationships across 1000+ application components and database entities.',
            'Implemented frontend-to-backend workflow tracing and table-level impact analysis for legacy modernization and business logic discovery.',
            'Designed Aurora PostgreSQL-based structured knowledge systems enabling intelligent querying, contextual analysis, and workflow exploration.',
            'Enabled engineering teams to accelerate modernization and forward engineering efforts by reducing manual dependency analysis effort by ~70%.',
            'Built scalable streaming-based conversational interfaces and multi-agent orchestration workflows supporting real-time reasoning and enterprise tool integrations.',
            'Developed CI/CD pipelines using Jenkins for automated deployment, workflow validation, and cloud-based platform operations on AWS infrastructure, with LLM evaluation (curated test sets, LLM-as-a-judge scoring and regression checks before releases).'
        ]
    },
    {
        id: 'devops-self-healing',
        title: 'DevOps Self-Healing AI System',
        organization: 'Accenture',
        description: 'Agentic DevOps automation framework that enables autonomous incident detection, root cause analysis (RCA), and intelligent remediation through a layered, multi-agent architecture, with human-in-the-loop approval of sensitive infrastructure changes.',
        technologies: ['LangGraph', 'Google ADK', 'Splunk', 'Prometheus', 'Ansible', 'FAISS', 'Slack', 'ServiceNow'],
        category: 'Multi-Agent',
        featured: true,
        highlights: [
            'Developed LLM-driven incident classifiers to parse real-time logs and metrics from Splunk and Prometheus, enabling intelligent alert generation.',
            'Engineered graph-based RCA agents using service dependency mapping and historical anomaly trends for proactive fault prediction.',
            'Built multi-agent orchestration pipelines using LangGraph and Google ADK to coordinate alert parsing, severity analysis, and remediation via Ansible, enabling faster incident triage and root-cause identification and reducing manual intervention for routine remediations.',
            'Implemented human-in-the-loop (HITL) workflows with Slack and ServiceNow integrations to validate and approve sensitive infrastructure changes.',
            'Designed a Retrieval-Augmented Generation (RAG) system that leverages internal knowledge bases and FAISS-vectorized incident history to suggest resolution steps based on past occurrences.',
            'Created a system-level brainmap capturing end-to-end agent workflows, signal routing, inter-agent dependencies, and HITL checkpoints to guide scalable implementation.'
        ]
    },
    {
        id: 'avatar-conversational-advisor',
        title: 'Avatar-Based Conversational Advisor',
        organization: 'Accenture',
        description: 'Avatar-based advisor that answers user queries in real time, built with NVIDIA Omniverse, ASR, and TTS.',
        technologies: ['NVIDIA Omniverse', 'NVIDIA ACE', 'RIVA ASR', 'TTS', 'NeMo', 'NIM', 'NeMo Guardrails', 'Llama', 'RAG', 'MemGPT', 'FastAPI', 'Docker', 'Azure App Services'],
        category: 'NVIDIA Tech',
        featured: true,
        metrics: [
            { value: '95%', label: 'chatbot accuracy (on an internal evaluation set)' },
            { value: '98%', label: 'language generation accuracy on an internal evaluation set for targeted cases' },
            { value: '10x', label: 'faster VectorDB data retrieval in dynamic chats' },
            { value: '20%', label: 'lower latency using FastAPI' }
        ],
        highlights: [
            'Developed a 95% accurate (on an internal evaluation set) avatar-based chatbot using NVIDIA Omniverse, ASR, and TTS for real-time responses.',
            'Enhanced conversation flow by 30% through RAG and MemGPT integration.',
            'Deployed NVIDIA ACE, RIVA ASR, and TTS for lifelike voice outputs, increasing user satisfaction by 30%.',
            'Improved security and conversation accuracy using NVIDIA NeMo Guardrails, reducing error rates by 15%.',
            'Leveraged NVIDIA NeMo and NIM for fine-tuning Llama, achieving 98% language generation accuracy on an internal evaluation set for targeted cases.',
            'Optimized VectorDB for 10x faster data retrieval in dynamic chats.',
            'Reduced latency by 20% using FastAPI for backend communication.',
            'Dockerized and deployed on Azure App Services, boosting scalability by 40%.'
        ]
    },
    {
        id: 'insurance-pdf-automation',
        title: 'Insurance PDF Automation',
        organization: 'TO THE NEW',
        description: 'Automatic Filling of Applications and SmartOffice: leveraged AI to automatically fill data into PDFs for 150+ insurance carriers, ensuring maximum accuracy in filling the form fields.',
        technologies: ['DistilBERT', 'AWS SageMaker', 'Rule-based Section Mapping'],
        category: 'Enterprise AI',
        featured: true,
        metrics: [
            { value: '150+', label: 'insurance carriers at 95% accuracy' },
            { value: '98%', label: 'DistilBERT label prediction accuracy' }
        ],
        highlights: [
            'Built an AI solution for auto-filling PDFs for 150+ insurance carriers with 95% accuracy.',
            'Deployed a custom DistilBERT model for label prediction, achieving 98% accuracy.',
            'Applied rule-based Section Mapping to improve data accuracy in PDFs.',
            'Mapped web form data to PDF fields with 95% accuracy.',
            'Integrated AWS SageMaker for real-time deployment and auto-retraining of models.'
        ]
    },
    {
        id: 'mem-rp',
        title: 'MEM-RP - Memory-First RAG System',
        organization: 'Open source',
        description: 'A Streamlit-based memory-first RAG system leveraging short-term memory (STM), long-term memory (LTM), and structured LLM reasoning for contextual continuity.',
        technologies: ['Streamlit', 'OpenAI GPT-4', 'FAISS', 'Python'],
        category: 'RAG Pipeline',
        githubUrl: 'https://github.com/RahulpndtRp/mem-rp',
        liveUrl: 'https://memlite.streamlit.app',
        featured: false
    },
    {
        id: 'askgenie',
        title: 'AskGenie - Answering Engine',
        organization: 'Open source',
        description: 'A FastAPI-based answering engine combining RAG, real-time search, and LLM reasoning with multi-model support.',
        technologies: ['FastAPI', 'OpenAI GPT-4', 'Groq Llama', 'FAISS', 'Redis', 'Python'],
        category: 'LLM Orchestration',
        githubUrl: 'https://github.com/RahulpndtRp/AskGenie',
        liveUrl: 'https://askgenie-rahulpndt.onrender.com/',
        featured: false
    },
    {
        id: 'ai-learning-assistant',
        title: 'AI Learning Assistant',
        organization: 'Open source',
        description: 'A modular FastAPI application for AI-assisted document analysis, YouTube summarization, and multi-PDF comparison.',
        technologies: ['FastAPI', 'LangChain', 'OpenAI GPT-4', 'YouTube API', 'Streamlit'],
        category: 'Full-Stack AI',
        githubUrl: 'https://github.com/RahulpndtRp/ai-learning-assistant',
        featured: false
    }
];

// Filter categories derived from the projects that exist, in first-seen order.
export const projectFilterCategories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

// Short descriptions for each filter category.
export const projectCategories: Record<string, string> = {
    'All': 'Work projects and open-source projects',
    'Multi-Agent': 'Agentic and multi-agent systems',
    'NVIDIA Tech': 'Built on the NVIDIA stack',
    'Enterprise AI': 'Enterprise document automation',
    'RAG Pipeline': 'Retrieval-augmented generation systems',
    'LLM Orchestration': 'Multi-model LLM applications',
    'Full-Stack AI': 'End-to-end AI applications'
};

// Counts derived from the projects array only.
export const portfolioStats = {
    totalProjects: projects.length,
    workProjects: projects.filter(p => !p.githubUrl).length,
    openSourceProjects: projects.filter(p => p.githubUrl).length
};
