import {
  Bot,
  Braces,
  BrainCircuit,
  Compass,
  Cpu,
  Database,
  Eye,
  FileCode2,
  FlaskConical,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Network,
  SearchCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react';

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = 'h-3.5 w-3.5' }: TechLogoProps) {
  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.6 2 8 3.9 8 3.9V6h4.1v.7H6.2S3 6.3 3 10.6c0 4.3 2.8 4.1 2.8 4.1h1.7v-2s-.1-2.8 2.7-2.8h4.5s2.5 0 2.5-2.4V4.4S17.6 2 11.9 2Zm-2.1 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.3 0 3.9-1.9 3.9-1.9V18h-4.1v-.7h5.9s3.2.4 3.2-3.9c0-4.3-2.8-4.1-2.8-4.1h-1.7v2s.1 2.8-2.7 2.8H9.3s-2.5 0-2.5 2.4v3.1S6.4 22 12.1 22Zm2.1-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            d="M11.5 11.2H8.9V19H7.1v-7.8H4.5V9.6h7v1.6Zm6.6 5.4c0 1.6-1.2 2.6-3.2 2.6-1.3 0-2.4-.4-3.1-1v-1.8c.7.6 1.8 1 2.9 1 .9 0 1.5-.3 1.5-.9 0-.6-.4-.9-1.6-1.3-1.6-.6-2.6-1.3-2.6-2.8 0-1.5 1.2-2.6 3.1-2.6 1.1 0 2 .3 2.7.7v1.7c-.6-.4-1.5-.8-2.5-.8-.9 0-1.4.3-1.4.8 0 .6.4.9 1.6 1.3 1.7.6 2.6 1.3 2.6 2.9Z"
            fill="#fff"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            d="M12.2 16.5c0 1.6-.9 2.5-2.5 2.5-1 0-1.8-.4-2.3-1l1.2-1c.3.4.6.6 1.1.6.6 0 .9-.3.9-1.1V11h1.6v5.5Zm6.2.1c0 1.5-1.1 2.4-2.9 2.4-1.3 0-2.3-.5-2.9-1.3l1.2-1c.4.6 1 .9 1.7.9.7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.4-1.2-1.4-.5-2.3-1.1-2.3-2.5 0-1.4 1.1-2.3 2.7-2.3 1.1 0 2 .4 2.5 1l-1.1 1c-.4-.4-.8-.6-1.4-.6-.6 0-1 .3-1 .7 0 .5.4.7 1.4 1.1 1.5.6 2.3 1.2 2.3 2.6Z"
            fill="#111827"
          />
        </svg>
      );

    case 'Java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8.5 17.5s-1 .6.7.8c2.1.2 3.2.2 5.5-.2 0 0 .6.4 1.4.7-5 2.1-11.3-.1-7.6-1.3Z" fill="#EA2D2E" />
          <path d="M7.9 15.1s-1.1.8.6 1c2.2.2 4 .2 7-.3 0 0 .4.4 1 .7-5.9 1.7-12.5.1-8.6-1.4Z" fill="#EA2D2E" />
          <path d="M13.2 10.6c1.2 1.4-.3 2.7-.3 2.7s3.1-1.6 1.7-3.6c-1.3-1.9-2.4-2.8 3.2-6 0 0-8.7 2.2-4.6 6.9Z" fill="#5382A1" />
          <path d="M18.6 19.3s.7.6-.8 1c-2.9.9-12 .9-14.5 0-.9-.4.8-.9 1.3-1 .5-.1.9-.1.9-.1-1-.7-6.6 1.4-2.8 2 10.2 1.7 18.6-.7 15.9-1.9Z" fill="#EA2D2E" />
          <path d="M9 12.6s-4.7 1.1-1.7 1.5c1.3.2 3.8.1 6.2-.1 1.9-.2 3.9-.5 3.9-.5s-.7.3-1.2.6c-4.8 1.3-14 .7-11.4-.6 2.2-1 4.2-.9 4.2-.9Z" fill="#5382A1" />
        </svg>
      );

    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3C13.3 10.7 14.4 11.8 17 11.8c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.7 7.1 14.6 6 12 6ZM7 12.2c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-.9-2-2-4.6-2Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#05998B" />
          <path d="M12.8 5.5 7.5 13h4.2l-.7 5.5 5.5-7.5h-4.2l.5-5.5Z" fill="#fff" />
        </svg>
      );

    case 'NestJS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M19.5 6.8c-1-2.3-3.6-3.8-6.8-3.8-4.5 0-8.2 3.4-8.2 7.8 0 2.9 1.5 5.4 3.8 6.8-.6-1.5-.3-3.3.9-4.5 1.6-1.6 4.1-1.4 5.5.2.9 1 1.1 2.4.7 3.7 2.5-1.4 4.1-4.1 4.1-7.2 0-1-.1-2-.0-3Z"
            fill="#E0234E"
          />
          <circle cx="12.5" cy="15.5" r="2.2" fill="#E0234E" />
        </svg>
      );

    case 'Prisma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 16.4 10.7 3.3c.5-1 1.9-1 2.4 0l6.6 13.7c.4.8 0 1.8-.9 2.1l-6.3 2.1c-.5.2-1 .1-1.5-.2l-6.4-3.1c-.6-.3-.8-1-.4-1.5Z"
            stroke="#A5B4FC"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 3.6v17.2" stroke="#60A5FA" strokeWidth="1.4" />
        </svg>
      );

    case 'PostgreSQL':
    case 'PostGIS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.5c-4.2 0-7.2 2.4-7.2 6.2 0 2.7 1.3 4.8 3.2 5.9v3.6c0 .7.6 1.3 1.3 1.3h1.2c.7 0 1.2-.5 1.3-1.2l.2-2.2h.5l.2 2.2c.1.7.6 1.2 1.3 1.2h1.2c.7 0 1.3-.6 1.3-1.3v-3.6c1.9-1.1 3.2-3.2 3.2-5.9 0-3.8-3-6.2-7.2-6.2Z"
            stroke="#60A5FA"
            strokeWidth="1.6"
          />
          <circle cx="9.5" cy="9.5" r="1" fill="#93C5FD" />
          <circle cx="14.5" cy="9.5" r="1" fill="#93C5FD" />
        </svg>
      );

    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="m12 4 8 3.5-8 3.5-8-3.5L12 4Z" fill="#DC382D" />
          <path d="m4 11.8 8 3.5 8-3.5" stroke="#DC382D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m4 16 8 3.5 8-3.5" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Docker':
    case 'Docker Compose':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="3" height="2.6" rx=".4" fill="#2496ED" />
          <rect x="7.8" y="10" width="3" height="2.6" rx=".4" fill="#2496ED" />
          <rect x="11.6" y="10" width="3" height="2.6" rx=".4" fill="#2496ED" />
          <rect x="7.8" y="6.6" width="3" height="2.6" rx=".4" fill="#2496ED" />
          <rect x="11.6" y="6.6" width="3" height="2.6" rx=".4" fill="#2496ED" />
          <path
            d="M2.5 13.8h15.2c1.4 0 2.5-.5 3.3-1.5.5 2.5-1.1 6.7-7.7 6.7-6.3 0-10.3-2.1-10.8-5.2Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.2 11.2 12.8 2.8a1.2 1.2 0 0 0-1.6 0L9.4 4.6l2.2 2.2a1.4 1.4 0 0 1 1.8 1.8l2.1 2.1a1.4 1.4 0 1 1-.9.9l-2-2v5.1a1.4 1.4 0 1 1-1.2 0V9.5a1.4 1.4 0 0 1-.8-1.8L8.5 5.5 2.8 11.2a1.2 1.2 0 0 0 0 1.6l8.4 8.4a1.2 1.2 0 0 0 1.6 0l8.4-8.4a1.2 1.2 0 0 0 0-1.6Z"
            fill="#F05032"
          />
        </svg>
      );

    case 'GitHub Actions':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="m10 8.5 6 3.5-6 3.5v-7Z" fill="#60A5FA" />
        </svg>
      );

    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 14.5c3.2 2.1 7.8 2.2 11.2.2M16.6 13.6l2 .3-.5 2"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.2 10.5 7.8 6l1.6 4.5M6.7 9.2h2.2M10.7 6l1 4.5 1-3.5 1 3.5 1-4.5M18 7c-.6-.4-1.5-.3-1.7.4-.2.6.3 1 1 1.2.7.2 1.1.6.9 1.3-.2.7-1.1.9-1.9.5"
            stroke="#E5E7EB"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Linux':
      return <Terminal className={`${className} text-amber-300`} />;

    case 'OpenAI API':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3a4.5 4.5 0 0 1 4.2 2.9 4.5 4.5 0 0 1 3.8 6.4 4.5 4.5 0 0 1-2.2 6.8 4.5 4.5 0 0 1-6.9 1.4 4.5 4.5 0 0 1-6.8-2.3A4.5 4.5 0 0 1 4 11.7 4.5 4.5 0 0 1 7.8 5.9 4.5 4.5 0 0 1 12 3Z"
            stroke="#10A37F"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="2.2" stroke="#10A37F" strokeWidth="1.5" />
        </svg>
      );

    case 'Anthropic API':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13.8 5h2.4l4.8 14h-2.5l-1-3.2h-4.9l-1 3.2H9.1L13.8 5Zm1.2 4.1-1.7 4.7h3.4L15 9.1ZM6.5 5h2.4l4.8 14h-2.5L6.5 5Z" fill="#D97757" />
        </svg>
      );

    case 'Gemini API':
      return <Sparkles className={`${className} text-blue-400`} />;

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12Z" fill="#EF652A" />
          <path d="M7.5 8h9l-.3 2.5H9.8l.2 2.2h6l-.5 5.1-3.5 1-3.5-1-.2-2.5h2.2l.1 1.1 1.4.4 1.4-.4.2-1.9H8L7.5 8Z" fill="#fff" />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.5v15l5.2-1.4L18.4 4.5H12Z" fill="#33A9DC" />
          <path d="M7.5 8h9l-.3 2.5H10l.2 2h5.7l-.5 5-3.4 1-3.4-1-.2-2.3h2.1l.1 1 1.4.4 1.4-.4.2-1.8H8.3L7.5 8Z" fill="#fff" />
        </svg>
      );

    case 'Leaflet.js':
      return <Compass className={`${className} text-emerald-400`} />;

    case 'Cloudflare Workers':
    case 'Cloudflare D1':
    case 'Durable Objects':
      return <Zap className={`${className} text-orange-400`} />;

    case 'LangChain':
      return <Network className={`${className} text-emerald-400`} />;

    case 'LangGraph':
      return <Workflow className={`${className} text-violet-400`} />;

    case 'Ollama':
      return <Bot className={`${className} text-zinc-200`} />;

    case 'RAG':
    case 'Embeddings':
      return <BrainCircuit className={`${className} text-blue-400`} />;

    case 'FAISS':
    case 'Pinecone':
    case 'pgvector':
      return <SearchCode className={`${className} text-cyan-400`} />;

    case 'NLP':
      return <Braces className={`${className} text-violet-300`} />;

    case 'Computer Vision':
      return <Eye className={`${className} text-blue-300`} />;

    case 'OWASP LLM Top 10':
    case 'OWASP Top 10':
      return <ShieldAlert className={`${className} text-amber-400`} />;

    case 'Prompt Injection Defense':
    case 'AI Guardrails':
      return <ShieldCheck className={`${className} text-violet-400`} />;

    case 'JWT':
      return <KeyRound className={`${className} text-pink-400`} />;

    case 'OAuth 2.0':
      return <Lock className={`${className} text-blue-400`} />;

    case 'RBAC':
      return <UserCheck className={`${className} text-indigo-400`} />;

    case 'Pytest':
      return <FlaskConical className={`${className} text-sky-400`} />;

    case 'HTTPX':
      return <Globe className={`${className} text-blue-300`} />;

    case 'SQL':
      return <Database className={`${className} text-sky-400`} />;

    case 'Bash':
      return <Terminal className={`${className} text-zinc-300`} />;

    case 'REST APIs':
      return <Webhook className={`${className} text-blue-400`} />;

    case 'SQLAlchemy':
      return <Layers className={`${className} text-rose-400`} />;

    case 'Pydantic':
      return <FileCode2 className={`${className} text-pink-400`} />;

    default:
      return <Cpu className={`${className} text-zinc-400`} />;
  }
}
