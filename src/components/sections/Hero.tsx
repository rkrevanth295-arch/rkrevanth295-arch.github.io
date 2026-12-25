import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { HeroGraphic } from '../ui/HeroGraphic';
import { GitHubIcon, LinkedInIcon } from '../ui/Icons';
import { TechLogo } from '../ui/TechLogo';

const CORE_PILLS = ['FastAPI', 'NestJS', 'TypeScript', 'PostgreSQL', 'LangGraph', 'React', 'Docker'];

interface HeroProps {
  onOpenAi: () => void;
}

export function Hero({ onOpenAi }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12)_0%,rgba(139,92,246,0.06)_45%,transparent_75%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-blue-200">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
              </span>
              {PROFILE.availabilityText}
            </div>

            {/* Eyebrow */}
            <p className="mt-6 font-mono text-xs font-medium tracking-[0.16em] text-zinc-400 uppercase">
              {PROFILE.eyebrow}
            </p>

            {/* Primary Headline */}
            <h1 className="mt-4 text-4xl font-bold tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              <span className="block">{PROFILE.headlineLines[0]}</span>
              <span className="mt-1 block bg-gradient-to-r from-zinc-100 via-blue-200 to-violet-300 bg-clip-text text-transparent">
                {PROFILE.headlineLines[1]}
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-400 active:scale-[0.99]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenAi}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/12 px-4 py-2.5 text-sm font-medium text-violet-100 transition-colors hover:border-violet-400/60 hover:bg-violet-500/20"
              >
                <Sparkles className="h-4 w-4 text-violet-300" />
                Talk to My AI
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Revanth_Kaushik_Raskas_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4 text-blue-400" />
                Download Resume
              </a>

              {PROFILE.githubUrl ? (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {PROFILE.linkedinUrl ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : null}
            </div>

            {/* Compact Technology Labels with Logos */}
            <div className="mt-9 border-t border-white/[0.06] pt-6">
              <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_PILLS.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    <TechLogo name={tech} className="h-3.5 w-3.5 shrink-0" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Clean Engineering Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroGraphic onOpenAi={onOpenAi} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
