import { ArrowRight, Sparkles } from 'lucide-react';
import { TechLogo } from './TechLogo';

interface HeroGraphicProps {
  onOpenAi: () => void;
}

const PILLARS = [
  {
    title: 'Backend & Data',
    accent: 'border-blue-500/30 bg-blue-500/[0.06]',
    dot: 'bg-blue-400',
    tools: ['FastAPI', 'NestJS', 'PostgreSQL', 'Prisma'],
  },
  {
    title: 'AI & Retrieval',
    accent: 'border-violet-500/30 bg-violet-500/[0.06]',
    dot: 'bg-violet-400',
    tools: ['LangGraph', 'LangChain', 'FAISS', 'Ollama'],
  },
  {
    title: 'Security & Cloud',
    accent: 'border-white/12 bg-white/[0.03]',
    dot: 'bg-cyan-400',
    tools: ['JWT', 'OWASP LLM Top 10', 'Docker', 'AWS'],
  },
];

export function HeroGraphic({ onOpenAi }: HeroGraphicProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14]/95 p-5 shadow-2xl shadow-black/60 sm:p-6">
      {/* Subtle Top Border Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
      />

      {/* Ambient SVG Network Graphic Backdrop */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#080A0F] p-5">
        <svg
          aria-hidden="true"
          viewBox="0 0 520 180"
          className="h-36 w-full sm:h-44"
          fill="none"
        >
          <defs>
            <radialGradient id="hero-node-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#080A0F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hero-arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          <rect width="520" height="180" fill="url(#hero-node-glow)" />

          {/* Concentric engineering orbits */}
          <ellipse cx="260" cy="90" rx="210" ry="68" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 5" />
          <ellipse cx="260" cy="90" rx="145" ry="48" stroke="url(#hero-arc)" strokeWidth="1.2" />
          <circle cx="260" cy="90" r="34" fill="rgba(59,130,246,0.12)" stroke="rgba(96,165,250,0.45)" />
          <circle cx="260" cy="90" r="18" fill="rgba(139,92,246,0.22)" stroke="#A78BFA" />

          {/* Connecting vectors */}
          <path d="M90 54 Q175 90 226 90" stroke="rgba(96,165,250,0.45)" strokeWidth="1.3" />
          <path d="M90 126 Q175 90 226 90" stroke="rgba(167,139,250,0.45)" strokeWidth="1.3" />
          <path d="M430 54 Q345 90 294 90" stroke="rgba(96,165,250,0.45)" strokeWidth="1.3" />
          <path d="M430 126 Q345 90 294 90" stroke="rgba(167,139,250,0.45)" strokeWidth="1.3" />

          {/* Satellite nodes */}
          <circle cx="90" cy="54" r="7" fill="#0E1117" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="90" cy="126" r="7" fill="#0E1117" stroke="#A78BFA" strokeWidth="1.5" />
          <circle cx="430" cy="54" r="7" fill="#0E1117" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="430" cy="126" r="7" fill="#0E1117" stroke="#38BDF8" strokeWidth="1.5" />

          {/* Center Core Label */}
          <text
            x="260"
            y="94"
            textAnchor="middle"
            fill="#F3F4F6"
            fontFamily="ui-monospace, monospace"
            fontSize="11"
            fontWeight="600"
          >
            RK.
          </text>
          <text
            x="90"
            y="38"
            textAnchor="middle"
            fill="#93C5FD"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
          >
            APIs
          </text>
          <text
            x="90"
            y="148"
            textAnchor="middle"
            fill="#C4B5FD"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
          >
            AGENTS
          </text>
          <text
            x="430"
            y="38"
            textAnchor="middle"
            fill="#93C5FD"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
          >
            RAG
          </text>
          <text
            x="430"
            y="148"
            textAnchor="middle"
            fill="#BAE6FD"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
          >
            CLOUD
          </text>
        </svg>
      </div>

      {/* 3 Core Engineering Pillars with Real Logos */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className={`rounded-xl border p-3.5 ${pillar.accent}`}
          >
            <div className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${pillar.dot}`} />
              <span className="font-mono text-[11px] font-medium text-zinc-200">
                {pillar.title}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {pillar.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#0B0E14]/90 px-2 py-1 font-mono text-[10.5px] text-zinc-300"
                >
                  <TechLogo name={tool} className="h-3 w-3 shrink-0" />
                  <span>{tool === 'OWASP LLM Top 10' ? 'OWASP LLM' : tool}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Talk to My AI CTA Strip */}
      <button
        type="button"
        onClick={onOpenAi}
        className="group mt-4 flex w-full items-center justify-between rounded-xl border border-blue-500/25 bg-blue-500/[0.07] px-4 py-3 text-left transition-colors hover:border-blue-400/50 hover:bg-blue-500/[0.13]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-500 to-violet-500 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-zinc-100 sm:text-sm">
              Talk to Revanth’s AI Assistant
            </p>
            <p className="text-[11px] text-zinc-400">
              Ask about projects, backend architecture, internships, or skills
            </p>
          </div>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-blue-300 transition-transform group-hover:translate-x-0.5" />
      </button>
    </div>
  );
}
