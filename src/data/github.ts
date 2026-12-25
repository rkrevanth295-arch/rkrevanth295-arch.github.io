import type { ConfiguredRepository } from '../types/portfolio';

export const CONFIGURED_REPOSITORIES: ConfiguredRepository[] = [
  {
    id: 'repo-wobble',
    name: 'wobble',
    description:
      'Privacy-focused anonymous social platform with customizable avatars, Durable Objects chat, and consent-based identity reveal.',
    primaryLanguage: 'TypeScript',
    technologies: ['React', 'Cloudflare Workers', 'Cloudflare D1', 'Durable Objects', 'Gemini API'],
    status: 'In Progress',
    // repoUrl: '',
  },
  {
    id: 'repo-agentos',
    name: 'agentos',
    description:
      'Local-first multi-agent AI platform built with LangGraph, Ollama, FastAPI, PostgreSQL, and FAISS.',
    primaryLanguage: 'Python',
    technologies: ['FastAPI', 'LangGraph', 'Ollama', 'FAISS', 'React'],
    status: 'Completed',
    // repoUrl: '',
  },
  {
    id: 'repo-sunvai',
    name: 'sunvai',
    description:
      'AI-assisted student grievance portal supporting classification, triage, and response drafting.',
    primaryLanguage: 'Python',
    technologies: ['FastAPI', 'PostgreSQL', 'LangChain', 'OpenAI API', 'React'],
    status: 'Completed',
    // repoUrl: '',
  },
  {
    id: 'repo-personal-rag',
    name: 'personal-rag',
    description:
      'Document ingestion, chunking, FAISS vector indexing, and grounded semantic question answering.',
    primaryLanguage: 'Python',
    technologies: ['Python', 'LangChain', 'FAISS', 'OpenAI API'],
    status: 'Completed',
    // repoUrl: '',
  },
];
