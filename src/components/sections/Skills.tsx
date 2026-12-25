import { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/skills';
import type { SkillTier } from '../../types/portfolio';
import { MotionSection, SectionHeader } from '../ui/MotionSection';
import { TechLogo } from '../ui/TechLogo';

type TierFilter = 'all' | SkillTier;

export function Skills() {
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');

  return (
    <MotionSection id="skills" className="border-b border-white/[0.06]">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Stack & engineering tools."
          description="Clean overview of technologies by layer, with each stack tool paired with its icon and core-focus indicator."
        />

        {/* Interactive Tier Filter */}
        <div className="mb-12 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-white/[0.08] bg-[#0E1117] p-1">
            {(
              [
                { value: 'all', label: 'All Stack' },
                { value: 'core', label: 'Core Focus' },
                { value: 'supporting', label: 'Additional Tools' },
              ] as const
            ).map((option) => {
              const active = tierFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTierFilter(option.value)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-white/10 text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Tier Legend */}
      <div className="mb-6 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-400" />
          <span className="font-mono">Core Stack</span>
          <span className="text-zinc-500">— regularly built with in projects &amp; internships</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full border border-zinc-500 bg-transparent" />
          <span className="font-mono">Additional Tools</span>
          <span className="text-zinc-500">— applied &amp; exploratory experience</span>
        </span>
      </div>

      {/* Category Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => {
          const visibleItems =
            tierFilter === 'all'
              ? category.items
              : category.items.filter((item) => item.tier === tierFilter);

          if (visibleItems.length === 0) return null;

          return (
            <article
              key={category.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-zinc-200 uppercase">
                  {category.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {visibleItems.map((skill) => {
                    const isCore = skill.tier === 'core';
                    return (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                          isCore
                            ? 'border-blue-500/30 bg-blue-500/[0.08] text-zinc-100'
                            : 'border-white/[0.08] bg-white/[0.02] text-zinc-300'
                        }`}
                      >
                        <TechLogo name={skill.name} className="h-3.5 w-3.5 shrink-0" />
                        <span>{skill.name}</span>
                        <span
                          aria-hidden="true"
                          title={isCore ? 'Core stack' : 'Additional tool'}
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCore
                              ? 'bg-blue-400'
                              : 'border border-zinc-500 bg-transparent'
                          }`}
                        />
                      </span>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </MotionSection>
  );
}
