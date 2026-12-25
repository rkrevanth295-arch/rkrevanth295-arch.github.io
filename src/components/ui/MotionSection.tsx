import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { ProjectStatus } from '../../types/portfolio';

interface MotionSectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function MotionSection({ id, children, className = '' }: MotionSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`relative scroll-mt-24 py-20 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </motion.section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="font-mono text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-zinc-100 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

const STATUS_STYLES: Record<ProjectStatus, { badge: string; dot: string }> = {
  Live: {
    badge: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
    dot: 'bg-blue-400',
  },
  Completed: {
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    dot: 'bg-violet-400',
  },
  'In Progress': {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
  },
  Planned: {
    badge: 'border-zinc-700 bg-zinc-800/70 text-zinc-300',
    dot: 'bg-zinc-400',
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${styles.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
      {status}
    </span>
  );
}
