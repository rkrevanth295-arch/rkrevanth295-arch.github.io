import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience';
import { MotionSection, SectionHeader } from '../ui/MotionSection';
import { TechLogo } from '../ui/TechLogo';

export function Experience() {
  return (
    <MotionSection id="experience" className="border-b border-white/[0.06]">
      <SectionHeader
        eyebrow="Experience"
        title="Applied engineering & research."
        description="Hands-on work across institutional backend architecture, access control systems, and applied NLP / Computer Vision research."
      />

      <div className="relative pl-6 sm:pl-9">
        {/* Vertical Timeline Rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-blue-500/70 via-violet-500/40 to-transparent sm:left-[11px]"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <article key={exp.id} className="relative">
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className={`absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border bg-[#08090C] sm:-left-9 sm:h-6 sm:w-6 ${
                  idx === 0
                    ? 'border-blue-400/70 shadow-[0_0_12px_rgba(59,130,246,0.45)]'
                    : 'border-violet-400/60'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${
                    idx === 0 ? 'bg-blue-400' : 'bg-violet-400'
                  }`}
                />
              </span>

              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-white/[0.06] pb-5 md:flex-row md:items-start">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-blue-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.organization}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-violet-300">
                      {exp.projectTitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400 md:flex-col md:items-end md:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-zinc-200">
                      <Calendar className="h-3.5 w-3.5 text-blue-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400/80"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      <TechLogo name={tech} className="h-3.5 w-3.5 shrink-0" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
