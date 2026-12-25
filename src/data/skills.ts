import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming and scripting languages used across backend, web, and data workflows.',
    items: [
      { name: 'Python', tier: 'core' },
      { name: 'TypeScript', tier: 'core' },
      { name: 'SQL', tier: 'core' },
      { name: 'JavaScript', tier: 'supporting' },
      { name: 'Java', tier: 'supporting' },
      { name: 'Bash', tier: 'supporting' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Frameworks, validation layers, and ORMs for building structured, type-safe APIs.',
    items: [
      { name: 'FastAPI', tier: 'core' },
      { name: 'REST APIs', tier: 'core' },
      { name: 'NestJS', tier: 'core' },
      { name: 'Prisma', tier: 'core' },
      { name: 'Pydantic', tier: 'supporting' },
      { name: 'SQLAlchemy', tier: 'supporting' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive web interfaces, component architecture, and interactive map visualizations.',
    items: [
      { name: 'React', tier: 'core' },
      { name: 'Tailwind CSS', tier: 'core' },
      { name: 'HTML5', tier: 'supporting' },
      { name: 'CSS3', tier: 'supporting' },
      { name: 'Leaflet.js', tier: 'supporting' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML / Generative AI',
    description: 'LLM orchestration, retrieval pipelines, vector indexing, and multimodal experimentation.',
    items: [
      { name: 'OpenAI API', tier: 'core' },
      { name: 'LangChain', tier: 'core' },
      { name: 'LangGraph', tier: 'core' },
      { name: 'RAG', tier: 'core' },
      { name: 'Embeddings', tier: 'core' },
      { name: 'FAISS', tier: 'core' },
      { name: 'Ollama', tier: 'supporting' },
      { name: 'Anthropic API', tier: 'supporting' },
      { name: 'pgvector', tier: 'supporting' },
      { name: 'Pinecone', tier: 'supporting' },
      { name: 'NLP', tier: 'supporting' },
      { name: 'Computer Vision', tier: 'supporting' },
    ],
  },
  {
    id: 'ai-security',
    title: 'AI Security',
    description: 'Defensive engineering practices for LLM applications and untrusted retrieval contexts.',
    items: [
      { name: 'OWASP LLM Top 10', tier: 'core' },
      { name: 'Prompt Injection Defense', tier: 'core' },
      { name: 'AI Guardrails', tier: 'supporting' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational storage, geospatial indexing, and low-latency caching layers.',
    items: [
      { name: 'PostgreSQL', tier: 'core' },
      { name: 'PostGIS', tier: 'supporting' },
      { name: 'Redis', tier: 'supporting' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    description: 'Automated API verification and asynchronous endpoint testing.',
    items: [
      { name: 'Pytest', tier: 'core' },
      { name: 'HTTPX', tier: 'supporting' },
    ],
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud',
    description: 'Containerized local environments, CI automation, and cloud deployment tooling.',
    items: [
      { name: 'Docker', tier: 'core' },
      { name: 'Git', tier: 'core' },
      { name: 'Linux', tier: 'core' },
      { name: 'Docker Compose', tier: 'supporting' },
      { name: 'AWS', tier: 'supporting' },
      { name: 'GitHub Actions', tier: 'supporting' },
    ],
  },
  {
    id: 'app-security',
    title: 'Application Security',
    description: 'Authentication, authorization, and secure web application standards.',
    items: [
      { name: 'JWT', tier: 'core' },
      { name: 'RBAC', tier: 'core' },
      { name: 'OAuth 2.0', tier: 'supporting' },
      { name: 'OWASP Top 10', tier: 'supporting' },
    ],
  },
];
