import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
  Twitter,
} from 'lucide-react';
import { OWNER_PROFILE } from './data/portfolioData';
import { AboutAndSkillsSection } from './components/AboutAndSkillsSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsAndVisitsSection } from './components/CredentialsAndVisitsSection';
import { GitHubLiveSection } from './components/GitHubLiveSection';
import { Navbar } from './components/Navbar';
import { OptimizedImage } from './components/OptimizedImage';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { TypewriterText } from './components/TypewriterText';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div id="top" className="min-h-screen bg-[#F5F2EB] text-[#111111] transition-colors duration-200 dark:bg-[#0A0A0A] dark:text-[#F5F2EB]">
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#C8FA19]"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        {/* Focused Hero Section */}
        <section className="pt-8 pb-14 sm:pt-12 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Compact Top Utility Strip with Dark Mode Toggle */}
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#111111]/10 pb-4 dark:border-white/10">
              <div className="font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                {OWNER_PROFILE.role} · {OWNER_PROFILE.degree}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#111111]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:border-white/20 dark:bg-[#161614] dark:text-[#F5F2EB] dark:hover:bg-white/10 dark:focus-visible:outline-[#C8FA19]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#C8FA19]" aria-hidden="true" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            {/* Split Hero Grid */}
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="min-h-[28px] font-mono text-sm font-bold tracking-wide text-[#111111] sm:text-base dark:text-[#C8FA19]">
                    <TypewriterText phrases={OWNER_PROFILE.heroTypedRoles} />
                  </div>

                  <h1
                    className="mt-3 font-display text-4xl font-black tracking-tight text-[#111111] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.03] dark:text-[#F5F2EB]"
                    style={{ textWrap: 'balance' }}
                  >
                    {OWNER_PROFILE.heroHeadline}
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3A3A35] sm:text-lg dark:text-[#C4C4BC]">
                    {OWNER_PROFILE.bio}
                  </p>
                </div>

                {/* Essential Portfolio CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#C8FA19] px-5 py-3 text-sm font-bold text-[#111111] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#d7ff47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#C8FA19]"
                  >
                    <span>View my work</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-sm font-bold text-[#F5F2EB] transition-colors hover:bg-[#242422] dark:bg-white dark:text-[#111111] dark:hover:bg-[#EAE6DC]"
                  >
                    <span>Get in touch</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#111111]/25 px-4 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/25 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download resume</span>
                  </button>

                  <div className="flex items-center gap-2 pl-0.5">
                    <a
                      href={OWNER_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Connect on LinkedIn"
                      title="Connect on LinkedIn"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={OWNER_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile (Ivanne359)"
                      title="GitHub (@Ivanne359)"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="https://x.com/ivannetripoli"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X profile"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                    >
                      <Twitter className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Hero Column: Large Showcased Portrait Card */}
              <div className="lg:col-span-6">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-full flex-col justify-between gap-3.5 rounded-[24px] border border-[#222220] bg-[#0B0B0B] p-4 text-[#F5F2EB] shadow-[0_20px_48px_rgba(0,0,0,0.18)] sm:p-5"
                >
                  {/* Large Showcased Portrait Frame */}
                  <div className="group relative min-h-[300px] flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#161614] sm:min-h-[360px]">
                    <OptimizedImage
                      src={OWNER_PROFILE.avatar}
                      alt={OWNER_PROFILE.avatarAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      priority
                      fallbackTitle="Ivanne Tripoli"
                    />

                    {/* Subtle Looping Sheen Sweep */}
                    <div
                      aria-hidden="true"
                      className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />

                    {/* Contrast Scrim & Portrait Identity Caption */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 pt-12 sm:p-5">
                      <div>
                        <div className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
                          {OWNER_PROFILE.name}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-[#E5E5DC]">
                          {OWNER_PROFILE.role} · Age {OWNER_PROFILE.age}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* About & Skills */}
        <AboutAndSkillsSection />

        {/* Projects */}
        <ProjectsSection />

        {/* Live GitHub Contributions & Repositories */}
        <GitHubLiveSection />

        {/* Certifications & Industry Visits */}
        <CredentialsAndVisitsSection />

        {/* Verified Contact & Social Links */}
        <ContactSection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#111111]/10 py-10 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="text-xs text-[#5A5A52] dark:text-[#A3A39C]">
            <span className="font-display font-bold text-[#111111] dark:text-[#F5F2EB]">
              {OWNER_PROFILE.name}
            </span>{' '}
            · Web Designer &amp; Developer · © {new Date().getFullYear()}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#4A4A45] dark:text-[#A3A39C]">
            <a href="#about" className="hover:text-[#111111] dark:hover:text-white">
              About
            </a>
            <a href="#skills" className="hover:text-[#111111] dark:hover:text-white">
              Skills
            </a>
            <a href="#work" className="hover:text-[#111111] dark:hover:text-white">
              Projects
            </a>
            <a href="#github" className="hover:text-[#111111] dark:hover:text-white">
              GitHub
            </a>
            <a href="#certifications" className="hover:text-[#111111] dark:hover:text-white">
              Certifications
            </a>
            <a href="#industry-visits" className="hover:text-[#111111] dark:hover:text-white">
              Industry Visits
            </a>
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              className="inline-flex items-center gap-1 font-mono hover:text-[#111111] dark:hover:text-[#C8FA19]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
