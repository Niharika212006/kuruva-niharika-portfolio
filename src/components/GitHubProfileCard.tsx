import { ExternalLink, FolderGit2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';

interface GitHubRepoSummary {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  updated_at: string;
}

export function GitHubProfileCard() {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>([]);
  const [publicRepoCount, setPublicRepoCount] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubProfile() {
      try {
        const username = portfolioData.candidate.githubUsername;
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`, {
            signal: controller.signal,
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          setStatus('unavailable');
          return;
        }

        const userData = (await userRes.json()) as { public_repos?: number };
        const repoData = (await reposRes.json()) as GitHubRepoSummary[];

        if (typeof userData.public_repos === 'number') {
          setPublicRepoCount(userData.public_repos);
        }
        if (Array.isArray(repoData)) {
          setRepos(repoData.slice(0, 4));
        }
        setStatus('ready');
      } catch {
        setStatus('unavailable');
      }
    }

    loadGitHubProfile();
    return () => controller.abort();
  }, []);

  return (
    <div className="mt-10 rounded-2xl border border-[#243044] bg-[#101827]/75 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#243044] bg-[#111827] text-[#60A5FA]">
            <GitHubIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#60A5FA]">
              Open-Source &amp; Repositories
            </p>
            <h3 className="mt-0.5 font-['Space_Grotesk'] text-lg font-semibold text-[#F8FAFC]">
              github.com/{portfolioData.candidate.githubUsername}
            </h3>
            <p className="mt-0.5 text-sm text-[#94A3B8]">
              {status === 'ready' && publicRepoCount !== null
                ? `${publicRepoCount} public repositories synced directly from GitHub`
                : 'Explore source repositories for CareAI, AI Resume Analyzer, and ongoing builds.'}
            </p>
          </div>
        </div>

        <a
          href={portfolioData.candidate.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-[#243044] bg-[#111827] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
        >
          <span>View GitHub Profile</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {status === 'ready' && repos.length > 0 && (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {repos.map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-xl border border-[#243044] bg-[#0B1120] p-3.5 transition-colors hover:border-[#60A5FA]/55"
              >
                <div className="flex items-center justify-between gap-2">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#64748B] transition-colors group-hover:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 truncate font-['JetBrains_Mono'] text-xs font-medium text-[#F8FAFC] group-hover:text-[#60A5FA]">
                  {repo.name}
                </p>
                <p className="mt-1 font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                  {repo.language ?? 'Repository'}
                </p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
