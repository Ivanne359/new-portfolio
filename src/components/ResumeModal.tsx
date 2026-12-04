import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  INDUSTRY_VISITS,
  OWNER_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadTextResume = () => {
    const lines = [
      `${OWNER_PROFILE.name.toUpperCase()} — ${OWNER_PROFILE.role}`,
      `${OWNER_PROFILE.degree} | Age ${OWNER_PROFILE.age}`,
      `Email: ${OWNER_PROFILE.email} | LinkedIn: ${OWNER_PROFILE.linkedinUrl}`,
      '',
      'SUMMARY',
      OWNER_PROFILE.bio,
      '',
      'SKILLS',
      ...SKILL_GROUPS.map((g) => `${g.title}: ${g.skills.join(', ')}`),
      '',
      'SELECTED PROJECTS',
      ...PROJECTS.map((p) => `- ${p.title} (${p.year}) — ${p.role}: ${p.summary} [${p.impactMetric}]`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer} (${c.year})`),
      '',
      'INDUSTRY VISITS & TECH EXPOSURE',
      ...INDUSTRY_VISITS.map((v) => `- ${v.company} (${v.eventType}, ${v.date}): ${v.takeaway}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ivanne-Tripoli-Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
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
            className="relative my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#111111]/15 bg-[#F5F2EB] p-6 text-[#111111] shadow-2xl sm:p-8 dark:border-white/15 dark:bg-[#121210] dark:text-[#F5F2EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#111111]/12 pb-5 dark:border-white/12">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
                  Curriculum Vitae
                </p>
                <h2 id="resume-modal-title" className="mt-1 font-display text-2xl font-black tracking-tight sm:text-3xl">
                  {OWNER_PROFILE.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#4A4A45] dark:text-[#B5B5AE]">
                  {OWNER_PROFILE.role} · {OWNER_PROFILE.degree}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadTextResume}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-[#F5F2EB] transition-colors hover:bg-[#242422] dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d8ff52]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save Resume (.TXT)</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#111111]/20 px-3.5 py-2 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/20 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#111111]/15 text-[#111111] hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                  Profile Summary
                </h3>
                <p className="mt-2 leading-relaxed text-[#3A3A35] dark:text-[#D0D0C8]">
                  {OWNER_PROFILE.bio}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#111111]/10 pt-5 sm:grid-cols-3 dark:border-white/10">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h4 className="font-display text-sm font-black">{group.title}</h4>
                    <p className="mt-1 font-mono text-xs text-[#4A4A45] dark:text-[#B5B5AE]">
                      {group.skills.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#111111]/10 pt-5 dark:border-white/10">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                  Projects &amp; Case Studies
                </h3>
                <ul className="mt-2.5 space-y-2.5">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>
                      <span className="font-bold">{project.title}</span>{' '}
                      <span className="font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                        ({project.year} · {project.role})
                      </span>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4A4A45] dark:text-[#B5B5AE]">
                        {project.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#111111]/10 pt-5 sm:grid-cols-2 dark:border-white/10">
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                    Certifications
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        <span className="font-bold">{c.title}</span> · {c.issuer} ({c.year})
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A5A52] dark:text-[#A3A39C]">
                    Industry Visits
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {INDUSTRY_VISITS.map((v) => (
                      <li key={v.id}>
                        <span className="font-bold">{v.company}</span> · {v.eventType} ({v.date})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
