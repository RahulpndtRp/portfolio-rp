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
  // The breadth of the resume's Technical Skills (Machine Learning, Deep Learning, LLMs, Agentic AI) in one line, no numbers.
  heroLine: 'From classic ML and deep learning to LLMs and AI agents — built, shipped and running in production.',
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
          proof: '~70% less manual dependency analysis effort', // home proof list: a clause of story.result
          pillar: 'agentic',
          // resume: Product Overview + bullets (500K+ VB6, 50K+ mappings, 1000+ components) + ~70% bullet.
          story: {
            problem:
              'Modernizing legacy insurance applications first means reverse engineering enterprise systems to understand their workflows, dependencies and business logic.',
            built:
              'Autonomous AI agents over 500K+ lines of VB6 code, logs and stored procedures, and pipelines generating 50K+ workflow mappings across 1000+ application components and database entities.',
            result:
              '~70% less manual dependency analysis effort, helping engineering teams accelerate modernization and forward engineering.',
          },
          // resume: bullets (agents, pipelines, Aurora PostgreSQL, tracing/impact analysis, streaming interfaces, Jenkins CI/CD + LLM evaluation).
          diagram: {
            title: 'From legacy code to workflow intelligence',
            steps: [
              [{ id: 'sources', label: 'VB6 code, logs & stored procedures', caption: 'Enterprise database interactions' }],
              [{ id: 'agents', label: 'Autonomous AI agents', caption: 'LangChain · Google ADK · Amazon Bedrock' }],
              [{ id: 'mappings', label: '50K+ workflow mappings & dependencies', caption: 'Across 1000+ components & database entities' }],
              [{ id: 'knowledge', label: 'Aurora PostgreSQL knowledge system', caption: 'Intelligent querying' }],
              [
                { id: 'tracing', label: 'Workflow tracing & impact analysis' },
                { id: 'chat', label: 'Streaming conversational interfaces' },
              ],
              [{ id: 'teams', label: 'Engineering teams', caption: 'Modernization & forward engineering' }],
            ],
            rail: 'CI/CD with Jenkins + LLM evaluation',
          },
          name: 'Agentic AI Platform for Legacy Modernization & Workflow Intelligence',
          shortName: 'Legacy Modernization Platform',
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
          proof: 'Faster incident triage and root-cause identification', // home proof list: a clause of story.result
          pillar: 'agentic',
          // resume: Product Overview + bullets; the resume has no numbers here, so the result is qualitative.
          story: {
            problem:
              'Incidents need detection, root cause analysis (RCA) and remediation, while sensitive infrastructure changes still need human approval.',
            built:
              'LLM incident classifiers on Splunk and Prometheus signals, graph-based RCA agents, RAG over FAISS incident history and Ansible remediation, with Slack and ServiceNow approval for sensitive changes.',
            result:
              'Faster incident triage and root-cause identification, and less manual intervention for routine remediations.',
          },
          // resume: bullets (classifiers, severity analysis, graph RCA, FAISS RAG, HITL via Slack/ServiceNow, Ansible, LangGraph + Google ADK).
          diagram: {
            title: 'From alert to remediation',
            steps: [
              [{ id: 'signals', label: 'Splunk & Prometheus logs and metrics' }],
              [{ id: 'classifier', label: 'LLM incident classifier', caption: 'Intelligent alert generation' }],
              [{ id: 'severity', label: 'Severity analysis' }],
              [
                { id: 'rca', label: 'Graph-based RCA agent', caption: 'Service dependency mapping' },
                { id: 'rag', label: 'RAG over FAISS incident history', caption: 'Suggests resolution steps' },
              ],
              [{ id: 'hitl', label: 'Human approval via Slack & ServiceNow', caption: 'For sensitive infrastructure changes' }],
              // Caption from the orchestration bullet: routine fixes are not all human-gated (only sensitive changes are).
              [{ id: 'remediation', label: 'Remediation via Ansible', caption: 'Routine remediations with reduced manual intervention' }],
            ],
            rail: 'Orchestrated with LangGraph + Google ADK',
          },
          name: 'DevOps Self-Healing AI System',
          shortName: 'DevOps Self-Healing AI',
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
          proof: '95% accuracy on an internal evaluation set', // home proof list: a clause of story.result
          pillar: 'rag-llm',
          badges: ['NVIDIA stack'],
          // resume: Product Overview + bullets; 95% and 98% keep their "internal evaluation set" qualifiers.
          story: {
            problem: 'Answer user queries in real time through an avatar with lifelike voice outputs.',
            built:
              'An avatar-based chatbot on NVIDIA Omniverse with RIVA ASR and TTS, Llama fine-tuned with NeMo and NIM, RAG with MemGPT, and NeMo Guardrails, on a FastAPI backend.',
            result:
              '95% accuracy on an internal evaluation set, 98% language generation accuracy on an internal evaluation set for targeted cases, 10x faster VectorDB retrieval in dynamic chats and 20% lower latency.',
          },
          // resume: bullets (Omniverse, RIVA ASR/TTS, ACE, NeMo/NIM fine-tuned Llama, RAG + MemGPT, VectorDB, Guardrails, FastAPI, Docker, Azure).
          diagram: {
            title: 'From user voice to avatar response',
            steps: [
              [{ id: 'query', label: 'User voice query' }],
              [{ id: 'asr', label: 'RIVA ASR' }],
              [
                { id: 'llm', label: 'Llama fine-tuned with NeMo & NIM' },
                { id: 'rag', label: 'RAG + MemGPT over VectorDB' },
              ],
              [{ id: 'guardrails', label: 'NeMo Guardrails', caption: 'Security and conversation accuracy' }],
              [{ id: 'voice', label: 'TTS + NVIDIA ACE', caption: 'Lifelike voice outputs' }],
              [{ id: 'avatar', label: 'NVIDIA Omniverse avatar', caption: 'Real-time responses' }],
            ],
            rail: 'FastAPI · Docker · Azure App Services',
          },
          name: 'Avatar-Based Conversational Advisor',
          shortName: 'Avatar Conversational Advisor',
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
          proof: '95% PDF auto-fill accuracy across 150+ insurance carriers', // home proof list: a clause of story.result
          pillar: 'applied-ml',
          // resume: Product Overview (150+ carriers, maximum accuracy) + bullets (95%, 98%, section mapping, SageMaker).
          story: {
            problem:
              'Fill application PDFs for 150+ insurance carriers automatically, with maximum accuracy in the form fields.',
            built:
              'A custom DistilBERT model for label prediction, web form data mapped to PDF fields, and rule-based section mapping to improve data accuracy, deployed on AWS SageMaker with auto-retraining.',
            result:
              '95% PDF auto-fill accuracy across 150+ insurance carriers, and 98% DistilBERT label prediction accuracy.',
          },
          // resume: bullets (web form data -> PDF fields, DistilBERT, rule-based Section Mapping, SageMaker auto-retraining).
          diagram: {
            title: 'From web form to filled PDF',
            steps: [
              [{ id: 'form', label: 'Web form data' }],
              [{ id: 'labels', label: 'DistilBERT label prediction' }],
              [{ id: 'sections', label: 'Rule-based section mapping' }],
              [{ id: 'fill', label: 'PDF field fill', caption: '150+ insurance carriers' }],
            ],
            rail: 'Deployed on AWS SageMaker with auto-retraining',
          },
          name: 'Automatic Filling of Applications and SmartOffice',
          shortName: 'Insurance PDF Auto-fill',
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
          pillar: 'applied-ml',
          name: 'Video Ready Revamp',
          shortName: 'Video Ready Revamp', // the resume's project name
          // resume: bullets 1-2 (recommendation engine; LightFM, SVD, TF-IDF). The resume gives no number.
          highlight: 'Recommendation engine with LightFM, SVD and TF-IDF',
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
          pillar: 'applied-ml',
          name: 'Tata Play OTT Support POD',
          shortName: 'Tata Play OTT Support POD', // the resume's project name
          // resume: bullet 1 (custom BERT model with few-shot learning to classify tickets, 95% accuracy).
          highlight: 'Few-shot BERT ticket classifier — 95% accuracy',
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

  // Capability pillars. Lines are plain-English paraphrases of resume bullets (no numbers, no new claims);
  // tools are spelled as in some evidence project's `tech` so a "used in" view can link them.
  pillars: [
    {
      id: 'agentic',
      title: 'Agentic AI systems',
      // resume: autonomous agents analyzing legacy code; DevOps remediation with HITL approval of sensitive changes.
      line: 'Teams of AI agents that analyze systems and act on them, with humans approving sensitive steps.',
      icon: 'Bot',
      evidence: ['legacy-modernization-agentic-platform', 'devops-self-healing-ai'],
      tools: ['LangGraph', 'Google ADK', 'LangChain', 'Amazon Bedrock'],
    },
    {
      id: 'rag-llm',
      title: 'RAG & LLM engineering',
      // resume: RAG over internal knowledge bases/FAISS; RAG + MemGPT; fine-tuning Llama with NeMo/NIM; LLM evaluation.
      line: 'Grounding LLMs in company knowledge, then fine-tuning and evaluating them.',
      icon: 'DatabaseZap',
      evidence: ['avatar-conversational-advisor', 'devops-self-healing-ai', 'legacy-modernization-agentic-platform'],
      tools: ['RAG', 'FAISS', 'Llama', 'NeMo'],
    },
    {
      id: 'applied-ml',
      title: 'Applied ML & NLP',
      // resume: DistilBERT label prediction, few-shot BERT ticket classifier, LightFM/SVD recommendation engine.
      line: 'Language and recommendation models that predict labels, classify tickets and recommend content.',
      icon: 'Brain',
      evidence: ['insurance-pdf-autofill', 'tata-play-ott-support-pod', 'video-ready-revamp'],
      tools: ['DistilBERT', 'BERT', 'LightFM', 'SVD'],
    },
    {
      id: 'mlops',
      title: 'Production & MLOps',
      // resume: SageMaker real-time deployment + auto-retraining; Jenkins CI/CD + regression checks; Docker, FastAPI, Azure App Services.
      line: 'Taking models into running services, with automated deployment, retraining and release checks.',
      icon: 'Rocket',
      evidence: ['insurance-pdf-autofill', 'legacy-modernization-agentic-platform', 'avatar-conversational-advisor'],
      tools: ['AWS SageMaker', 'Jenkins', 'Docker', 'FastAPI'],
    },
  ],

  // Home "What I know" tiles, one per resume skill area. Tools are `skills` items verbatim (or an item's
  // abbreviation in parentheses). NVIDIA Tech is folded in: NeMo under Generative AI & LLMs (Llama fine-tuned
  // with NeMo/NIM), speech (ASR/TTS, the RIVA work) under Deep Learning & NLP.
  expertise: [
    {
      id: 'machine-learning',
      label: 'Machine Learning',
      title: 'Predict & decide',
      tools: ['Regression', 'Classification', 'Clustering', 'XGBoost', 'Forecasting', 'Hypothesis Testing'],
    },
    {
      id: 'deep-learning-nlp',
      label: 'Deep Learning & NLP',
      title: 'Understand language & speech',
      tools: ['PyTorch', 'TensorFlow', 'Transformers', 'BERT', 'LSTM', 'ASR', 'TTS'],
    },
    {
      id: 'generative-ai-llms',
      label: 'Generative AI & LLMs',
      title: 'Ground and tune LLMs',
      tools: ['RAG', 'Fine-Tuning', 'LoRA', 'LLM Evaluation', 'Anthropic Claude', 'Llama', 'NeMo'],
    },
    {
      id: 'agentic-ai',
      label: 'Agentic AI',
      title: 'Agents that act',
      tools: ['LangGraph', 'Google ADK', 'LangChain', 'AutoGen', 'CrewAI', 'PydanticAI'],
    },
    {
      id: 'mlops-cloud',
      label: 'MLOps & Cloud',
      title: 'Ship and run it',
      tools: ['AWS', 'Azure', 'GCP', 'SageMaker', 'Docker', 'Kubernetes', 'CI/CD'],
    },
    {
      id: 'data-vector-dbs',
      label: 'Data & Vector DBs',
      title: 'Store and retrieve',
      tools: ['Postgres', 'Vector DB', 'Milvus', 'Qdrant', 'Pinecone', 'GraphDB', 'PySpark'],
    },
  ],
};
