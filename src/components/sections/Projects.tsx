import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, ChevronDown, Layers, Orbit, Sparkles } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import type { ProjectItem, ProjectStatus } from '../../types/portfolio';
import { GitHubIcon } from '../ui/Icons';
import { MotionSection, SectionHeader, StatusBadge } from '../ui/MotionSection';
import { TechLogo } from '../ui/TechLogo';
import { WorksWheel, type WorksWheelItem } from '../ui/works-wheel';

const BASE = import.meta.env.BASE_URL;

const PROJECT_ART: Record<string, string> = {
  wobble: `${BASE}projects/wobble-card.svg`,
  sunvai: `${BASE}projects/sunvai-card.svg`,
  agentos: `${BASE}projects/agentos-card.svg`,
  'personal-rag': `${BASE}projects/personalrag-card.svg`,
};

const WHEEL_ITEMS: WorksWheelItem[] = PROJECTS.map((project) => ({
  title: project.name,
  image: PROJECT_ART[project.id] ?? '/projects/agentos-card.svg',
  href: `#project-${project.id}`,
}));

function ProjectCard({ project }: { project: ProjectItem }) {
  const [showArchitecture, setShowArchitecture] = useState(false);

  return (
    <motion.article
      id={`project-${project.id}`}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="surface-card flex scroll-mt-24 flex-col justify-between rounded-2xl p-6 sm:p-7"
    >
      <div>
        {/* Top Row: Category & Status */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium tracking-wider text-blue-400 uppercase">
            {project.category}
          </span>
          <StatusBadge status={project.status} />
        </div>

        {/* Project Name & Description */}
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-zinc-50">
          {project.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
          {project.description}
        </p>

        {/* Engineering Highlight */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-violet-500/25 bg-violet-500/[0.08] px-3 py-1.5 text-xs text-violet-200">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-400" />
          <span>{project.highlight}</span>
        </div>

        {/* Problem Solved */}
        <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
          <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
            Problem Solved
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
            {project.problemSolved}
          </p>
        </div>

        {/* Specialized Agents (if present, e.g. AgentOS) */}
        {project.agents && project.agents.length > 0 ? (
          <div className="mt-5">
            <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              <Bot className="h-3.5 w-3.5 text-blue-400" />
              Coordinated Agents
            </p>
            <div className="grid grid-cols-2 gap-2">
              {project.agents.map((agent) => (
                <div
                  key={agent}
                  className="rounded-lg border border-blue-500/20 bg-blue-500/[0.06] px-3 py-2 font-mono text-xs text-blue-200"
                >
                  {agent}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Key Engineering Features */}
        <div className="mt-5">
          <p className="mb-2.5 font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
            Key Engineering Features
          </p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable System Architecture Flow */}
        <div className="mt-5 border-t border-white/[0.06] pt-4">
          <button
            type="button"
            onClick={() => setShowArchitecture((prev) => !prev)}
            aria-expanded={showArchitecture}
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300 transition-colors hover:text-blue-300"
          >
            <Layers className="h-3.5 w-3.5 text-blue-400" />
            <span>{showArchitecture ? 'Hide Architecture' : 'Inspect System Architecture'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showArchitecture ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showArchitecture ? (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.architecture.map((node) => (
                <div
                  key={node.layer}
                  className="rounded-lg border border-white/[0.07] bg-[#090B10] px-3 py-2"
                >
                  <span className="block font-mono text-[10px] tracking-wider text-blue-400 uppercase">
                    {node.layer}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-200">
                    {node.component}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Bottom: Stack with Logos & Optional Verified Links */}
      <div className="mt-6 border-t border-white/[0.06] pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              <TechLogo name={tech} className="h-3 w-3 shrink-0" />
              {tech}
            </span>
          ))}
        </div>

        {project.githubUrl || project.liveUrl ? (
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Source Code
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-blue-500/35 bg-blue-500/15 px-3.5 py-1.5 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/25 hover:text-white"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const availableStatuses = Array.from(
    new Set(PROJECTS.map((p) => p.status))
  ) as ProjectStatus[];

  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [showWheel, setShowWheel] = useState(true);

  const filteredProjects =
    statusFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === statusFilter);

  return (
    <MotionSection id="projects" className="border-b border-white/[0.06]">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Engineered systems & AI products."
          description="Explore the visual project index or inspect full specifications below."
        />

        {availableStatuses.length > 1 ? (
          <div className="mb-12 inline-flex flex-wrap rounded-xl border border-white/[0.08] bg-[#0E1117] p-1">
            {(['All', ...availableStatuses] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-white/10 text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Interactive WorksWheel Showcase */}
      <div className="mb-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0E14]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-[#0E121A] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <Orbit className="h-3.5 w-3.5 text-blue-400" />
            <span>Scroll, drag, or use arrow keys to rotate projects</span>
          </div>

          <button
            type="button"
            onClick={() => setShowWheel((prev) => !prev)}
            className="inline-flex min-h-[32px] items-center rounded-lg border border-white/[0.08] bg-[#08090C] px-3 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            {showWheel ? 'Hide Wheel' : 'Show Wheel'}
          </button>
        </div>

        {showWheel ? (
          <div className="h-[420px] w-full sm:h-[500px]">
            <WorksWheel
              items={WHEEL_ITEMS}
              label="Works '26"
              action="Inspect"
              className="bg-[#0B0E14]"
            />
          </div>
        ) : null}
      </div>

      {/* Detailed Engineering Project Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </MotionSection>
  );
}
