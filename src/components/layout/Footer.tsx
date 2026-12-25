import { ArrowUp, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { GitHubIcon, LinkedInIcon } from '../ui/Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#07080B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-200">
            Designed &amp; Built by {PROFILE.name}
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            &copy; {currentYear} &middot; {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {PROFILE.githubUrl ? (
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : null}

          {PROFILE.linkedinUrl ? (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          ) : null}

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Revanth"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-blue-400" />
            Email
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
