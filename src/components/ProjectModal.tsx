import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { OptimizedImage } from './OptimizedImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#111111]/15 bg-[#F5F2EB] text-[#111111] shadow-2xl dark:border-white/15 dark:bg-[#121210] dark:text-[#F5F2EB]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Image Banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#181816]">
              <OptimizedImage
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
                fallbackTitle={project.title}
                accentHex={project.accentHex}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111111]/85 text-white backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#C8FA19]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#111111] dark:text-[#C8FA19]">
                  {project.impactMetric}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-black tracking-tight sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#3A3A35] dark:text-[#D0D0C8]">
                {project.summary}
              </p>

              <div className="mt-5 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                Stack: {project.stack.join(' · ')}
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#111111]/10 pt-6 md:grid-cols-2 dark:border-white/10">
                <div>
                  <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#111111] dark:text-[#F5F2EB]">
                    Engineering Architecture
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3A3A35] dark:text-[#C4C4BC]">
                    {project.architectureNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: project.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#111111] dark:text-[#F5F2EB]">
                    Measured Outcomes
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3A3A35] dark:text-[#C4C4BC]">
                    {project.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#2ED55B]"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#111111]/10 pt-6 dark:border-white/10">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111111] px-5 py-2.5 text-sm font-bold text-[#F5F2EB] transition-colors hover:bg-[#2A2A27] dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d8ff52]"
                >
                  <span>Inspect Case Study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#111111]/20 px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/20 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                >
                  <span>Source Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
