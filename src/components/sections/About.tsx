import { Cpu, Database, Cloud, Lock, Server, Workflow, MapPin, GraduationCap, Calendar } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MotionSection, SectionHeader } from '../ui/MotionSection';

const INTEREST_ICONS = [Server, Workflow, Cpu, Lock, Database, Cloud];

export function About() {
  const { about } = PROFILE;

  return (
    <MotionSection id="about" className="border-b border-white/[0.06]">
      <SectionHeader eyebrow="About" title={about.heading} />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Narrative Column */}
        <div className="space-y-5 lg:col-span-7">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-zinc-300 sm:text-[17px]"
            >
              {paragraph}
            </p>
          ))}

          {/* Profile Snapshot Strip */}
          <div className="grid gap-3 pt-4 sm:grid-cols-3">
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 uppercase">
                <GraduationCap className="h-3.5 w-3.5 text-blue-400" />
                Program
              </div>
              <p className="mt-2 text-sm font-medium text-zinc-100">
                Computer Science Engineering
              </p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 uppercase">
                <Calendar className="h-3.5 w-3.5 text-violet-400" />
                Cohort
              </div>
              <p className="mt-2 text-sm font-medium text-zinc-100">2024–2028</p>
            </div>
            <div className="surface-card rounded-xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 uppercase">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                Location
              </div>
              <p className="mt-2 text-sm font-medium text-zinc-100">Hyderabad, India</p>
            </div>
          </div>

          {/* Core Direction Pills */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="inline-flex items-center gap-2 rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1.5 font-mono text-xs text-blue-200">
              Interested in Backend Engineering
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200">
              Interested in AI Engineering
            </span>
          </div>
        </div>

        {/* Technical Interests Column */}
        <div className="lg:col-span-5">
          <div className="surface-card rounded-2xl p-6">
            <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
              Technical Interests
            </h3>
            <div className="mt-5 grid gap-3.5">
              {about.interests.map((interest, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                return (
                  <div
                    key={interest.title}
                    className="group flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.015] p-3.5 transition-colors hover:border-white/15 hover:bg-white/[0.03]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121620] text-blue-400 transition-colors group-hover:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-zinc-100">
                        {interest.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {interest.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
