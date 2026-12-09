// src/data/experience.ts
// Every line below is copied from the current resume (docs/superpowers/specs/resume-2026-12-09.txt).
import { Experience, Education, Achievement, Certification } from '@/types';

export const experiences: Experience[] = [
    {
        id: 'accenture',
        title: 'AI/ML Computational Science Senior Analyst',
        company: 'Accenture',
        duration: 'May 2024 – Present',
        description: [
            'Agentic AI Platform for Legacy Modernization & Workflow Intelligence: Developed AWS-hosted full-stack agentic AI platform using React, Python, LangChain, Google ADK, and Amazon Bedrock (Claude/OpenAI/Self-Hosted models).',
            'Built autonomous AI agents to analyze and process 500K+ lines of VB6 code, logs, stored procedures, and enterprise database interactions.',
            'Engineered automated pipelines generating 50K+ workflow mappings and dependency relationships across 1000+ application components and database entities.',
            'DevOps Self-Healing AI System: Built multi-agent orchestration pipelines using LangGraph and Google ADK to coordinate alert parsing, severity analysis, and remediation via Ansible, enabling faster incident triage and root-cause identification and reducing manual intervention for routine remediations.',
            'Implemented human-in-the-loop (HITL) workflows with Slack and ServiceNow integrations to validate and approve sensitive infrastructure changes.',
            'Avatar-Based Conversational Advisor: Developed a 95% accurate (on an internal evaluation set) avatar-based chatbot using NVIDIA Omniverse, ASR, and TTS for real-time responses.'
        ],
        technologies: ['LangChain', 'LangGraph', 'Google ADK', 'Amazon Bedrock', 'AWS', 'Aurora PostgreSQL', 'Jenkins', 'Ansible', 'NVIDIA Omniverse', 'NVIDIA ACE', 'RIVA ASR', 'NeMo Guardrails', 'FastAPI', 'Azure App Services'],
        achievements: [
            'Enabled engineering teams to accelerate modernization and forward engineering efforts by reducing manual dependency analysis effort by ~70%.',
            'Leveraged NVIDIA NeMo and NIM for fine-tuning Llama, achieving 98% language generation accuracy on an internal evaluation set for targeted cases.'
        ]
    },
    {
        id: 'to-the-new',
        title: 'Software Engineer - Data Scientist',
        company: 'TO THE NEW',
        duration: 'September 2021 – April 2024',
        description: [
            'Automatic Filling of Applications and SmartOffice: Built an AI solution for auto-filling PDFs for 150+ insurance carriers with 95% accuracy.',
            'Integrated AWS SageMaker for real-time deployment and auto-retraining of models.',
            'Video Ready Revamp: Built the recommendation engine for the VideoReady tool, using LightFM, SVD, TF-IDF, scikit-surprise for building content-based, collaborative and hybrid filtering models.',
            'Tata Play OTT Support POD: Built a custom BERT model with few-shot learning to classify tickets, achieving 95% accuracy.',
            'Created a generic script robust to data changes and containerized the whole solution using Docker and FastAPI.'
        ],
        technologies: ['DistilBERT', 'BERT', 'AWS SageMaker', 'LightFM', 'SVD', 'TF-IDF', 'scikit-surprise', 'Docker', 'FastAPI'],
        achievements: [
            'Deployed a custom DistilBERT model for label prediction, achieving 98% accuracy.',
            'Mapped web form data to PDF fields with 95% accuracy.'
        ]
    }
];

export const education: Education[] = [
    {
        id: 'btech-cse',
        degree: 'B.Tech. in Computer Science and Engineering',
        institution: 'IMS Engineering College',
        duration: 'August 2017 – July 2021'
    }
];

export const achievements: Achievement[] = [
    {
        id: 'nvidia-ai-nim-hackathon-2024',
        title: 'Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024',
        date: '2024',
        category: 'Hackathon'
    },
    {
        id: 'india-gsi-open-hackathon-2025',
        title: 'Winner of India GSI Open Hackathon 2025',
        date: '2025',
        category: 'Hackathon'
    }
];

export const certifications: Certification[] = [
    { id: 'claude-certified-architect', name: 'Claude Certified Architect – Foundations Certification' },
    { id: 'databricks-ml-associate', name: 'Databricks Certified Machine Learning Associate' },
    { id: 'tensorflow-ai-ml-dl', name: 'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning' },
    { id: 'cnn-tensorflow', name: 'Convolutional Neural Networks in TensorFlow' },
    { id: 'statistics-mathematics', name: 'Statistics & Mathematics for Data Science & Data Analytics' },
    { id: 'nlp-python', name: 'NLP-Natural Language Processing with Python' }
];
