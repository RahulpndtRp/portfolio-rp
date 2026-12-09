// src/data/skills.ts
// Copied from the Technical Skills section of the current resume, in the same order.
import { Skill } from '@/types';

export const skills: Skill[] = [
    // Generative AI
    { name: 'Retrieval-Augmented Generation (RAG)', category: 'Generative AI' },
    { name: 'LlamaIndex', category: 'Generative AI' },
    { name: 'LangGraph', category: 'Generative AI' },
    { name: 'Fine-Tuning', category: 'Generative AI' },
    { name: 'LoRA', category: 'Generative AI' },
    { name: 'QLoRA', category: 'Generative AI' },
    { name: 'Parameter-Efficient Fine-Tuning (PEFT)', category: 'Generative AI' },
    { name: 'SFT', category: 'Generative AI' },
    { name: 'LLMOps', category: 'Generative AI' },
    { name: 'LLM Evaluation', category: 'Generative AI' },

    // LLMs
    { name: 'Anthropic Claude', category: 'LLMs' },
    { name: 'Llama', category: 'LLMs' },
    { name: 'OpenAI', category: 'LLMs' },
    { name: 'ChatGPT', category: 'LLMs' },
    { name: 'Gemini', category: 'LLMs' },
    { name: 'Mistral AI', category: 'LLMs' },
    { name: 'Hugging Face', category: 'LLMs' },

    // Agentic AI
    { name: 'LangChain', category: 'Agentic AI' },
    { name: 'Google ADK', category: 'Agentic AI' },
    { name: 'LangGraph', category: 'Agentic AI' },
    { name: 'AutoGen', category: 'Agentic AI' },
    { name: 'PydanticAI', category: 'Agentic AI' },
    { name: 'CrewAI', category: 'Agentic AI' },

    // Machine Learning
    { name: 'Regression', category: 'Machine Learning' },
    { name: 'Classification', category: 'Machine Learning' },
    { name: 'Clustering', category: 'Machine Learning' },
    { name: 'Ensemble learning', category: 'Machine Learning' },
    { name: 'XGBoost', category: 'Machine Learning' },
    { name: 'Random forest', category: 'Machine Learning' },
    { name: 'Data Modeling', category: 'Machine Learning' },
    { name: 'Forecasting', category: 'Machine Learning' },
    { name: 'Predictive Analysis', category: 'Machine Learning' },
    { name: 'Statistical Analysis', category: 'Machine Learning' },
    { name: 'Probability Theory', category: 'Machine Learning' },
    { name: 'Hypothesis Testing', category: 'Machine Learning' },
    { name: 'ANOVA Testing', category: 'Machine Learning' },

    // Deep Learning
    { name: 'Natural language processing', category: 'Deep Learning' },
    { name: 'Recurrent Neural Network', category: 'Deep Learning' },
    { name: 'LSTM', category: 'Deep Learning' },
    { name: 'Transformers', category: 'Deep Learning' },
    { name: 'BERT', category: 'Deep Learning' },
    { name: 'Convolutional Neural Network', category: 'Deep Learning' },
    { name: 'Sentiment Analysis', category: 'Deep Learning' },
    { name: 'Automatic Speech Recognition (ASR)', category: 'Deep Learning' },
    { name: 'Text-to-Speech (TTS)', category: 'Deep Learning' },

    // NVIDIA Tech
    { name: 'NemoClaw', category: 'NVIDIA Tech' },
    { name: 'Omniverse', category: 'NVIDIA Tech' },
    { name: 'MetaHuman', category: 'NVIDIA Tech' },
    { name: 'Avatar', category: 'NVIDIA Tech' },
    { name: 'NIMs', category: 'NVIDIA Tech' },
    { name: 'NeMo', category: 'NVIDIA Tech' },
    { name: 'RIVA', category: 'NVIDIA Tech' },
    { name: 'ACE Agent', category: 'NVIDIA Tech' },
    { name: 'Guardrails', category: 'NVIDIA Tech' },

    // ML & DL Tools
    { name: 'NumPy', category: 'ML & DL Tools' },
    { name: 'TensorFlow', category: 'ML & DL Tools' },
    { name: 'PyTorch', category: 'ML & DL Tools' },
    { name: 'Scikit-learn', category: 'ML & DL Tools' },
    { name: 'Pandas', category: 'ML & DL Tools' },
    { name: 'PySpark', category: 'ML & DL Tools' },
    { name: 'NLTK', category: 'ML & DL Tools' },
    { name: 'MLRun', category: 'ML & DL Tools' },

    // IDE/Build Tools
    { name: 'Git', category: 'IDE/Build Tools' },
    { name: 'Docker', category: 'IDE/Build Tools' },
    { name: 'CI/CD', category: 'IDE/Build Tools' },
    { name: 'Kubernetes', category: 'IDE/Build Tools' },
    { name: 'Jupyter Notebook', category: 'IDE/Build Tools' },
    { name: 'JupyterLab', category: 'IDE/Build Tools' },
    { name: 'VS Code', category: 'IDE/Build Tools' },
    { name: 'Jenkins', category: 'IDE/Build Tools' },
    { name: 'SonarQube', category: 'IDE/Build Tools' },

    // Cloud Services
    { name: 'AWS', category: 'Cloud Services' },
    { name: 'Azure', category: 'Cloud Services' },
    { name: 'GCP', category: 'Cloud Services' },
    { name: 'SageMaker', category: 'Cloud Services' },
    { name: 'Databricks', category: 'Cloud Services' },

    // Database
    { name: 'Postgres', category: 'Database' },
    { name: 'Vector DB', category: 'Database' },
    { name: 'GraphDB', category: 'Database' },
    { name: 'Milvus', category: 'Database' },
    { name: 'Qdrant', category: 'Database' },
    { name: 'Pinecone', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },

    // Programming Languages/Frameworks
    { name: 'Python', category: 'Programming Languages/Frameworks' },
    { name: 'FastAPI', category: 'Programming Languages/Frameworks' },
    { name: 'Flask', category: 'Programming Languages/Frameworks' },
    { name: 'REST API', category: 'Programming Languages/Frameworks' }
];

export default skills;
