// The single source of portfolio facts. Every value is transcribed from
// docs/superpowers/specs/resume-2026-12-09.txt; numbers and qualifiers are copied exactly.
import type { Profile } from './types';

export const profile: Profile = {
  name: 'Rahul Pandey',
  headline: 'Data Scientist',
  title: 'Data Scientist — Generative & Agentic AI',
  tagline: 'Generative AI · Agentic AI · RAG · LLMs · MLOps',
  summary:
    'Data Scientist with 5+ years of experience building Generative AI, Agentic AI and RAG systems, with strong foundations in Machine Learning, Deep Learning, Advanced NLP, LLMs, PyTorch, TensorFlow, AWS, SageMaker, Azure and MLOps. Winner of the NVIDIA AI NIM Hackathon at the NVIDIA AI Summit 2024, showcasing innovative problem-solving and technical expertise.',
  yearsOfExperience: '5+',
  location: 'India',
  email: 'pyrahulpndt@gmail.com',
  siteUrl: 'https://www.rahulpandey.xyz',
  resumeUrl: '/Rahul_Pandey_Resume.pdf',
  resumeFileName: 'Rahul_Pandey_Resume.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/rp-rahulpandey/',
    github: 'https://github.com/RahulpndtRp',
  },

  roles: [
    {
      id: 'accenture',
      company: 'Accenture',
      title: 'AI/ML Computational Science Senior Analyst',
      start: 'May 2024',
      end: 'Present',
      projects: [
        {
          id: 'legacy-modernization-agentic-platform',
          caseStudySlug: 'legacy-modernization-agentic-platform',
          name: 'Agentic AI Platform for Legacy Modernization & Workflow Intelligence',
          summary:
            'Agentic AI platform that reverse engineers enterprise systems and extracts workflow intelligence to speed legacy insurance modernization.',
          overview:
            'Agentic AI platform designed to accelerate legacy insurance application modernization by reverse engineering enterprise systems, extracting workflow intelligence, and enabling contextual business logic analysis through autonomous AI agents.',
          bullets: [
            'Built autonomous AI agents to analyze and process 500K+ lines of VB6 code, logs, stored procedures, and enterprise database interactions.',
            'Engineered automated pipelines generating 50K+ workflow mappings and dependency relationships across 1000+ application components and database entities.',
            'Enabled engineering teams to accelerate modernization and forward engineering efforts by reducing manual dependency analysis effort by ~70%.',
            'Developed AWS-hosted full-stack agentic AI platform using React, Python, LangChain, Google ADK, and Amazon Bedrock (Claude/OpenAI/Self-Hosted models).',
            'Built scalable streaming-based conversational interfaces and multi-agent orchestration workflows supporting real-time reasoning and enterprise tool integrations.',
            'Implemented frontend-to-backend workflow tracing and table-level impact analysis for legacy modernization and business logic discovery.',
            'Designed Aurora PostgreSQL-based structured knowledge systems enabling intelligent querying, contextual analysis, and workflow exploration.',
            'Developed CI/CD pipelines using Jenkins for automated deployment, workflow validation, and cloud-based platform operations on AWS infrastructure, with LLM evaluation (curated test sets, LLM-as-a-judge scoring and regression checks before releases).',
          ],
          tech: ['React', 'Python', 'LangChain', 'Google ADK', 'Amazon Bedrock', 'Aurora PostgreSQL', 'Jenkins', 'AWS'],
          metrics: [
            { value: '500K+', label: 'lines of VB6 code analyzed' },
            { value: '50K+', label: 'workflow mappings generated' },
            { value: '1000+', label: 'application components and database entities' },
            { value: '~70%', label: 'less manual dependency analysis effort' },
          ],
          outcomes: [],
        },
        {
          id: 'devops-self-healing-ai',
          caseStudySlug: 'devops-self-healing-ai',
          name: 'DevOps Self-Healing AI System',
          summary:
            'Multi-agent DevOps framework for autonomous incident detection, root cause analysis and remediation.',
          overview:
            'Agentic DevOps automation framework that enables autonomous incident detection, root cause analysis (RCA), and intelligent remediation through a layered, multi-agent architecture.',
          bullets: [
            'Built multi-agent orchestration pipelines using LangGraph and Google ADK to coordinate alert parsing, severity analysis, and remediation via Ansible, enabling faster incident triage and root-cause identification and reducing manual intervention for routine remediations.',
            'Developed LLM-driven incident classifiers to parse real-time logs and metrics from Splunk and Prometheus, enabling intelligent alert generation.',
            'Engineered graph-based RCA agents using service dependency mapping and historical anomaly trends for proactive fault prediction.',
            'Designed a Retrieval-Augmented Generation (RAG) system that leverages internal knowledge bases and FAISS-vectorized incident history to suggest resolution steps based on past occurrences.',
            'Implemented human-in-the-loop (HITL) workflows with Slack and ServiceNow integrations to validate and approve sensitive infrastructure changes.',
            'Created a system-level brainmap capturing end-to-end agent workflows, signal routing, inter-agent dependencies, and HITL checkpoints to guide scalable implementation.',
          ],
          tech: ['LangGraph', 'Google ADK', 'Splunk', 'Prometheus', 'Ansible', 'FAISS', 'Slack', 'ServiceNow'],
          metrics: [],
          outcomes: [
            'Faster incident triage and root-cause identification.',
            'Reduced manual intervention for routine remediations.',
            'Sensitive infrastructure changes validated and approved through human-in-the-loop workflows.',
          ],
        },
        {
          id: 'avatar-conversational-advisor',
          caseStudySlug: 'avatar-conversational-advisor',
          name: 'Avatar-Based Conversational Advisor',
          summary: 'Avatar-based advisor that answers user queries in real time.',
          overview: 'Avatar-based advisor that answers user queries in real time.',
          bullets: [
            'Developed a 95% accurate (on an internal evaluation set) avatar-based chatbot using NVIDIA Omniverse, ASR, and TTS for real-time responses.',
            'Leveraged NVIDIA NeMo and NIM for fine-tuning Llama, achieving 98% language generation accuracy on an internal evaluation set for targeted cases.',
            'Optimized VectorDB for 10x faster data retrieval in dynamic chats.',
            'Dockerized and deployed on Azure App Services, boosting scalability by 40%.',
            'Enhanced conversation flow by 30% through RAG and MemGPT integration.',
            'Deployed NVIDIA ACE, RIVA ASR, and TTS for lifelike voice outputs, increasing user satisfaction by 30%.',
            'Reduced latency by 20% using FastAPI for backend communication.',
            'Improved security and conversation accuracy using NVIDIA NeMo Guardrails, reducing error rates by 15%.',
          ],
          tech: [
            'NVIDIA Omniverse', 'NVIDIA ACE', 'RIVA ASR', 'TTS', 'NeMo', 'NIM', 'NeMo Guardrails', 'Llama',
            'RAG', 'MemGPT', 'VectorDB', 'FastAPI', 'Docker', 'Azure App Services',
          ],
          metrics: [
            { value: '95%', label: 'chatbot accuracy (on an internal evaluation set)' },
            { value: '98%', label: 'language generation accuracy on an internal evaluation set for targeted cases' },
            { value: '10x', label: 'faster VectorDB data retrieval in dynamic chats' },
            { value: '20%', label: 'lower latency using FastAPI' },
          ],
          outcomes: [],
        },
      ],
    },
    {
      id: 'to-the-new',
      company: 'TO THE NEW',
      title: 'Software Engineer - Data Scientist',
      start: 'September 2021',
      end: 'April 2024',
      projects: [
        {
          id: 'insurance-pdf-autofill',
          caseStudySlug: 'insurance-pdf-autofill',
          name: 'Automatic Filling of Applications and SmartOffice',
          summary:
            'AI that automatically fills data into PDFs for 150+ insurance carriers, ensuring maximum accuracy in the form fields.',
          overview:
            'The objective of the project was to leverage AI for automatically filling data into PDFs for 150+ insurance carriers, ensuring maximum accuracy in filling the form fields.',
          bullets: [
            'Built an AI solution for auto-filling PDFs for 150+ insurance carriers with 95% accuracy.',
            'Deployed a custom DistilBERT model for label prediction, achieving 98% accuracy.',
            'Mapped web form data to PDF fields with 95% accuracy.',
            'Integrated AWS SageMaker for real-time deployment and auto-retraining of models.',
            'Applied rule-based Section Mapping to improve data accuracy in PDFs.',
          ],
          tech: ['DistilBERT', 'AWS SageMaker', 'Rule-based Section Mapping'],
          metrics: [
            { value: '150+', label: 'insurance carriers' },
            { value: '95%', label: 'PDF auto-fill accuracy' },
            { value: '98%', label: 'DistilBERT label prediction accuracy' },
          ],
          outcomes: [],
        },
        {
          id: 'video-ready-revamp',
          name: 'Video Ready Revamp',
          summary: "Recommendation engine for Video Ready, TO THE NEW's internal product for OTT platforms.",
          overview: 'Video Ready is an internal product of TO THE NEW for OTT platforms.',
          bullets: [
            'Built the recommendation engine for the VideoReady tool.',
            'Utilized multiple algorithms like LightFM, SVD, TF-IDF, scikit-surprise for building content-based, collaborative and hybrid filtering models.',
            'Provided multiple on-demand recommendation rails.',
            'Built dashboards tracking multiple accuracy metrics to evaluate models.',
            'Curated data from multiple sources and engineered features for model input.',
          ],
          tech: ['LightFM', 'SVD', 'TF-IDF', 'scikit-surprise'],
          metrics: [],
          outcomes: [],
        },
        {
          id: 'tata-play-ott-support-pod',
          name: 'Tata Play OTT Support POD',
          summary:
            'Freshservice-based support system for resolving Tata Play user queries, where agents address tickets as they arise.',
          overview:
            'Tata Play is an internal account at TO THE NEW, aimed at resolving user queries through a support system built on Freshservice, where agents address tickets as they arise.',
          bullets: [
            'Built a custom BERT model with few-shot learning to classify tickets, achieving 95% accuracy.',
            'Created a generic script robust to data changes and containerized the whole solution using Docker and FastAPI.',
          ],
          tech: ['BERT', 'Freshservice', 'Docker', 'FastAPI'],
          metrics: [{ value: '95%', label: 'ticket classification accuracy' }],
          outcomes: [],
        },
      ],
    },
  ],

  skills: [
    {
      label: 'Generative AI',
      items: [
        'Retrieval-Augmented Generation (RAG)', 'LlamaIndex', 'LangGraph', 'Fine-Tuning', 'LoRA', 'QLoRA',
        'Parameter-Efficient Fine-Tuning (PEFT)', 'SFT', 'LLMOps', 'LLM Evaluation',
      ],
    },
    {
      label: 'LLMs',
      items: ['Anthropic Claude', 'Llama', 'OpenAI', 'ChatGPT', 'Gemini', 'Mistral AI', 'Hugging Face'],
    },
    {
      label: 'Agentic AI',
      items: ['LangChain', 'Google ADK', 'LangGraph', 'AutoGen', 'PydanticAI', 'CrewAI'],
    },
    {
      label: 'Machine Learning',
      items: [
        'Regression', 'Classification', 'Clustering', 'Ensemble learning', 'XGBoost', 'Random forest', 'Data Modeling',
        'Forecasting', 'Predictive Analysis', 'Statistical Analysis', 'Probability Theory', 'Hypothesis Testing',
        'ANOVA Testing',
      ],
    },
    {
      label: 'Deep Learning',
      items: [
        'Natural language processing', 'Recurrent Neural Network', 'LSTM', 'Transformers', 'BERT',
        'Convolutional Neural Network', 'Sentiment Analysis', 'Automatic Speech Recognition (ASR)', 'Text-to-Speech (TTS)',
      ],
    },
    {
      label: 'NVIDIA Tech',
      items: ['NemoClaw', 'Omniverse', 'MetaHuman', 'Avatar', 'NIMs', 'NeMo', 'RIVA', 'ACE Agent', 'Guardrails'],
    },
    {
      label: 'ML & DL Tools',
      items: ['NumPy', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'PySpark', 'NLTK', 'MLRun'],
    },
    {
      label: 'IDE/Build Tools',
      items: ['Git', 'Docker', 'CI/CD', 'Kubernetes', 'Jupyter Notebook', 'JupyterLab', 'VS Code', 'Jenkins', 'SonarQube'],
    },
    {
      label: 'Cloud Services',
      items: ['AWS', 'Azure', 'GCP', 'SageMaker', 'Databricks'],
    },
    {
      label: 'Database',
      items: ['Postgres', 'Vector DB', 'GraphDB', 'Milvus', 'Qdrant', 'Pinecone', 'MySQL', 'MongoDB'],
    },
    {
      label: 'Programming Languages/Frameworks',
      items: ['Python', 'FastAPI', 'Flask', 'REST API'],
    },
  ],

  awards: [
    { title: 'Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024', event: 'NVIDIA AI NIM Hackathon', year: '2024' },
    { title: 'Winner of India GSI Open Hackathon 2025', event: 'India GSI Open Hackathon', year: '2025' },
  ],

  certifications: [
    'Claude Certified Architect – Foundations Certification',
    'Databricks Certified Machine Learning Associate',
    'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning',
    'Convolutional Neural Networks in TensorFlow',
    'Statistics & Mathematics for Data Science & Data Analytics',
    'NLP-Natural Language Processing with Python',
  ],

  education: {
    degree: 'B.Tech. in Computer Science and Engineering',
    institution: 'IMS Engineering College',
    start: 'August 2017',
    end: 'July 2021',
  },

  openSource: [
    {
      name: 'MEM-RP',
      description:
        'A Streamlit-based memory-first RAG system leveraging short-term memory (STM), long-term memory (LTM), and structured LLM reasoning for contextual continuity.',
      href: 'https://github.com/RahulpndtRp/mem-rp',
      tech: ['Streamlit', 'OpenAI GPT-4', 'FAISS', 'Python'],
    },
    {
      name: 'AskGenie',
      description: 'A FastAPI-based answering engine combining RAG, real-time search, and LLM reasoning with multi-model support.',
      href: 'https://github.com/RahulpndtRp/AskGenie',
      tech: ['FastAPI', 'OpenAI GPT-4', 'Groq Llama', 'FAISS', 'Redis', 'Python'],
    },
    {
      name: 'AI Learning Assistant',
      description:
        'A modular FastAPI application for AI-assisted document analysis, YouTube summarization, and multi-PDF comparison.',
      href: 'https://github.com/RahulpndtRp/ai-learning-assistant',
      tech: ['FastAPI', 'LangChain', 'OpenAI GPT-4', 'YouTube API', 'Streamlit'],
    },
  ],
};
