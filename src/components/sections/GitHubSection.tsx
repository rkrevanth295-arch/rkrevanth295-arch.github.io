import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, RefreshCw } from 'lucide-react';
import { CONFIGURED_REPOSITORIES } from '../../data/github';
import { PROFILE } from '../../data/profile';
import type { ConfiguredRepository } from '../../types/portfolio';
import { GitHubIcon } from '../ui/Icons';
import { MotionSection, SectionHeader, StatusBadge } from '../ui/MotionSection';
import { TechLogo } from '../ui/TechLogo';

interface LiveGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  fork: boolean;
}

export function GitHubSection() {
  const [liveRepos, setLiveRepos] = useState<LiveGitHubRepo[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const username = PROFILE.githubUsername.trim();
    if (!username) return;

    let cancelled = false;
    setIsLoading(true);

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub API unavailable'))))
      .then((data: LiveGitHubRepo[]) => {
        if (!cancelled && Array.isArray(data)) {
          setLiveRepos(data.filter((r) => !r.fork).slice(0, 4));
        }
      })
      .catch(() => {
        if (!cancelled) setLiveRepos(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const showLive = Boolean(liveRepos && liveRepos.length > 0);

  return (
    <MotionSection id="github" className="border-b border-white/[0.06]">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Code & Repositories"
          title="Selected engineering repositories."
          description={
            showLive
              ? `Synced from GitHub (@${PROFILE.githubUsername}).`
              : 'Configured repository showcase aligned with active and completed portfolio systems.'
          }
        />

        {PROFILE.githubUrl ? (
          <div className="mb-12">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              View GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : null}
      </div>

      {isLoading ? (
        <div className="mb-6 flex items-center gap-2 font-mono text-xs text-zinc-400">
          <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-400" />
          Loading public repositories...
        </div>
      ) : null}

      {showLive && liveRepos ? (
        <div className="grid gap-5 md:grid-cols-2">
          {liveRepos.map((repo) => (
            <article
              key={repo.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-100">
                    <FolderGit2 className="h-4 w-4 text-blue-400" />
                    <span>{repo.name}</span>
                  </div>
                  {repo.language ? (
                    <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      {repo.language}
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {repo.description ?? 'Public repository'}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {(repo.topics ?? []).slice(0, 4).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-blue-300 hover:text-blue-200"
                >
                  Open Repo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {CONFIGURED_REPOSITORIES.map((repo: ConfiguredRepository) => (
            <article
              key={repo.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-100">
                    <FolderGit2 className="h-4 w-4 text-blue-400" />
                    <span>{repo.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      {repo.primaryLanguage}
                    </span>
                    <StatusBadge status={repo.status} />
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {repo.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {repo.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      <TechLogo name={tech} className="h-3 w-3 shrink-0" />
                      {tech}
                    </span>
                  ))}
                </div>

                {repo.repoUrl ? (
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-blue-300 hover:text-blue-200"
                  >
                    Open Repo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </MotionSection>
  );
}
