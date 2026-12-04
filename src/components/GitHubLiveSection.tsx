import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Github, RefreshCw, Star } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';

interface GitHubContributionDay {
  date: string;
  level: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
}

interface GitHubLivePayload {
  profile: {
    login: string;
    name: string;
    avatarUrl: string;
    bio: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
  };
  totalContributions: number;
  contributions: GitHubContributionDay[];
  repos: GitHubRepo[];
  topLanguages: Array<{ name: string; count: number }>;
  fetchedAt: string;
}

function getLevelColor(level: number) {
  if (level === 0) return 'bg-[#171B17]';
  if (level === 1) return 'bg-[#14532D]';
  if (level === 2) return 'bg-[#16A34A]';
  if (level === 3) return 'bg-[#4ADE80]';
  return 'bg-[#C8FA19]';
}

export function GitHubLiveSection() {
  const [data, setData] = useState<GitHubLivePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(null);

  const loadGitHub = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await fetch(`/api/github/live${forceRefresh ? '?refresh=true' : ''}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error ?? 'Could not load live GitHub activity.');
        return;
      }
      setData(json as GitHubLivePayload);
    } catch {
      setError('Unable to reach GitHub live service right now.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadGitHub(false);
  }, [loadGitHub]);

  // Group chronological contributions into 7-day columns (weeks)
  const weeks: GitHubContributionDay[][] = [];
  if (data?.contributions.length) {
    for (let i = 0; i < data.contributions.length; i += 7) {
      weeks.push(data.contributions.slice(i, i + 7));
    }
  }

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
              Live GitHub
            </p>
            <h2
              id="github-heading"
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
              style={{ textWrap: 'balance' }}
            >
              Real-time contributions &amp; repositories
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadGitHub(true)}
              disabled={refreshing}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#111111]/20 bg-white px-4 py-2 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 disabled:opacity-60 dark:border-white/20 dark:bg-[#161614] dark:text-[#F5F2EB] dark:hover:bg-white/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{refreshing ? 'Syncing...' : 'Refresh Live'}</span>
            </button>

            <a
              href={OWNER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#111111] px-4 py-2 text-xs font-bold text-[#F5F2EB] transition-colors hover:bg-[#242422] dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d7ff47]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>@{OWNER_PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading && !data && (
          <div className="mt-8 rounded-[22px] border border-[#222220] bg-[#0B0B0B] p-6 text-[#F5F2EB]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="h-24 animate-pulse rounded-2xl bg-[#181816]" />
              <div className="h-24 animate-pulse rounded-2xl bg-[#181816]" />
              <div className="h-24 animate-pulse rounded-2xl bg-[#181816]" />
            </div>
            <div className="mt-5 h-28 animate-pulse rounded-2xl bg-[#181816]" />
          </div>
        )}

        {/* Error State */}
        {error && !data && (
          <div className="mt-8 rounded-2xl border border-[#111111]/15 bg-[#FAF8F3] p-6 dark:border-white/15 dark:bg-[#131311]">
            <p className="text-sm font-medium text-[#3A3A35] dark:text-[#C4C4BC]">{error}</p>
            <button
              type="button"
              onClick={() => loadGitHub(true)}
              className="mt-3 inline-flex min-h-[40px] items-center rounded-xl bg-[#111111] px-4 py-2 text-xs font-bold text-[#F5F2EB] dark:bg-[#C8FA19] dark:text-[#111111]"
            >
              Retry Live Fetch
            </button>
          </div>
        )}

        {/* Live GitHub Bento Card + Repositories */}
        {data && (
          <div className="mt-8 space-y-6">
            <div className="rounded-[22px] border border-[#222220] bg-[#0B0B0B] p-5 text-[#F5F2EB] shadow-[0_18px_40px_rgba(0,0,0,0.14)] sm:p-6">
              {/* Top Stats Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#C8FA19] p-4 text-[#111111]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/75">
                    Contributions (Last Year)
                  </div>
                  <div className="mt-1 font-display text-3xl font-black tracking-tight tabular-nums">
                    {data.totalContributions.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FF2A85] p-4 text-[#111111]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/75">
                    Public Repositories
                  </div>
                  <div className="mt-1 font-display text-3xl font-black tracking-tight tabular-nums">
                    {data.profile.publicRepos}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#D4BEFF] p-4 text-[#111111]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/75">
                    Followers · Following
                  </div>
                  <div className="mt-1 font-display text-3xl font-black tracking-tight tabular-nums">
                    {data.profile.followers} · {data.profile.following}
                  </div>
                </div>
              </div>

              {/* Live Contribution Heatmap */}
              <div className="mt-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#A3A39C]">
                  <span>
                    {hoveredDay
                      ? `${hoveredDay.date} · Activity level ${hoveredDay.level}/4`
                      : `Contribution calendar for @${data.profile.login}`}
                  </span>
                  <span>
                    Synced {new Date(data.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="overflow-x-auto pb-2">
                  <div
                    className="grid min-w-[680px] grid-flow-col gap-[3px]"
                    role="img"
                    aria-label="Live GitHub contribution heatmap for Ivanne359"
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                        {week.map((day) => (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            aria-label={`${day.date}: activity level ${day.level}`}
                            className={`h-3 w-3 rounded-[2px] transition-transform duration-100 hover:scale-125 focus-visible:outline-1 focus-visible:outline-white ${getLevelColor(
                              day.level
                            )}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-[10px] text-[#8C8C85]">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`inline-block h-2.5 w-2.5 rounded-[2px] ${getLevelColor(lvl)}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>

            {/* Latest Repositories Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {data.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] p-5 transition-transform duration-150 hover:-translate-y-0.5 dark:border-white/12 dark:bg-[#131311]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                      <span>{repo.language}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                      {repo.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A4A45] dark:text-[#B5B5AE]">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#111111]/10 pt-3 font-mono text-[11px] text-[#5A5A52] tabular-nums dark:border-white/10 dark:text-[#A3A39C]">
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks}
                      </span>
                    </span>
                    <span>
                      Updated {new Date(repo.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
