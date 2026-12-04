import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type PortfolioProject } from '../data/portfolioData';
import { OptimizedImage } from './OptimizedImage';
import { ProjectModal } from './ProjectModal';

type FilterCategory = 'All' | PortfolioProject['category'];

const FILTER_OPTIONS: FilterCategory[] = ['All', 'Full-Stack', 'UI/UX Design', 'Web App'];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[#111111]/10 py-14 sm:py-16 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
              Projects
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F2EB]"
              style={{ textWrap: 'balance' }}
            >
              Selected works
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#111111]/15 bg-[#EAE6DC] p-1 dark:border-white/15 dark:bg-[#161614]"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === option
                    ? 'bg-[#111111] text-[#F5F2EB] dark:bg-[#C8FA19] dark:text-[#111111]'
                    : 'text-[#4A4A45] hover:text-[#111111] dark:text-[#A3A39C] dark:hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const spanClass =
              filter === 'All' && project.featuredSpan
                ? 'lg:col-span-7'
                : filter === 'All'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] transition-transform duration-200 hover:-translate-y-1 dark:border-white/12 dark:bg-[#131311] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#C8FA19]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181816]">
                    <OptimizedImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      priority={index === 0}
                      fallbackTitle={project.title}
                      accentHex={project.accentHex}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-black tracking-tight text-[#111111] sm:text-2xl dark:text-[#F5F2EB]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#4A4A45] dark:text-[#B5B5AE]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#111111]/10 pt-4 dark:border-white/10">
                      <span className="font-mono text-xs text-[#5A5A52] truncate dark:text-[#A3A39C]">
                        {project.stack.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] whitespace-nowrap shrink-0 group-hover:underline dark:text-[#C8FA19]">
                        Read case study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
