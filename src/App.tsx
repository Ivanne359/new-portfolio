import { useEffect, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUp,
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

  // Pointer-reactive subtle 3D tilt for the Hero Portrait showcase card
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawTiltY, { stiffness: 180, damping: 22 });

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltX.set(-py * 8);
    rawTiltY.set(px * 8);
  };

  const handlePortraitLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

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
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-[#F5F2EB] text-[#111111] transition-colors duration-200 dark:bg-[#0A0A0A] dark:text-[#F5F2EB]"
      >
        {/* Keyboard Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#C8FA19]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          {/* Focused Hero Section */}
          <section className="pt-6 pb-14 sm:pt-12 sm:pb-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              {/* Compact Top Utility Strip with Icon-Only Mobile Theme Toggle */}
              <div className="mb-7 flex items-center justify-between gap-3 border-b border-[#111111]/10 pb-3.5 sm:mb-8 sm:gap-4 sm:pb-4 dark:border-white/10">
                <div className="min-w-0 font-mono text-[11px] leading-snug text-[#5A5A52] sm:text-xs dark:text-[#A3A39C]">
                  {OWNER_PROFILE.role} · {OWNER_PROFILE.degree}
                </div>

                <motion.button
                  type="button"
                  onClick={toggleTheme}
                  whileTap={{ scale: 0.94 }}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#111111]/20 bg-white text-xs font-bold text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:h-auto sm:min-h-[38px] sm:w-auto sm:gap-2 sm:rounded-lg sm:px-3.5 sm:py-1.5 dark:border-white/20 dark:bg-[#161614] dark:text-[#F5F2EB] dark:hover:bg-white/10 dark:focus-visible:outline-[#C8FA19]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {theme === 'dark' ? (
                      <motion.span
                        key="sun"
                        initial={{ rotate: -45, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 45, opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Sun className="h-4 w-4 text-[#C8FA19] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Light Mode</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="moon"
                        initial={{ rotate: 45, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -45, opacity: 0 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Moon className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Dark Mode</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Split Hero Grid */}
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between lg:col-span-6"
                >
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
                  <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                    <motion.a
                      href="#work"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C8FA19] px-4 py-3 text-sm font-bold text-[#111111] whitespace-nowrap hover:bg-[#d7ff47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] sm:px-5 dark:focus-visible:outline-[#C8FA19]"
                    >
                      <span>View my work</span>
                      <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </motion.a>

                    <motion.a
                      href="#contact"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-3 text-sm font-bold text-[#F5F2EB] whitespace-nowrap transition-colors hover:bg-[#242422] sm:px-5 dark:bg-white dark:text-[#111111] dark:hover:bg-[#EAE6DC]"
                    >
                      <span>Get in touch</span>
                    </motion.a>

                    <div className="col-span-2 flex items-center justify-between gap-2.5 sm:contents">
                      <motion.button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#111111]/25 px-3.5 py-3 text-xs font-bold text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111]/5 sm:flex-initial sm:px-4 sm:text-sm dark:border-white/25 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                      >
                        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Download resume</span>
                      </motion.button>

                      <div className="flex shrink-0 items-center gap-2">
                        <motion.a
                          href={OWNER_PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          aria-label="Connect on LinkedIn"
                          title="Connect on LinkedIn"
                          className="inline-flex h-[46px] w-11 items-center justify-center rounded-xl border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                        >
                          <Linkedin className="h-4 w-4" aria-hidden="true" />
                        </motion.a>
                        <motion.a
                          href={OWNER_PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          aria-label="GitHub profile (Ivanne359)"
                          title="GitHub (@Ivanne359)"
                          className="inline-flex h-[46px] w-11 items-center justify-center rounded-xl border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </motion.a>
                        <motion.a
                          href="https://x.com/ivannetripoli"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          aria-label="X profile"
                          className="inline-flex h-[46px] w-11 items-center justify-center rounded-xl border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
                        >
                          <Twitter className="h-4 w-4" aria-hidden="true" />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Hero Column: Interactive 3D-Tilt Portrait Card */}
                <div className="lg:col-span-6 [perspective:1000px]">
                  <motion.div
                    onMouseMove={handlePortraitMove}
                    onMouseLeave={handlePortraitLeave}
                    style={{ rotateX, rotateY }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-full flex-col justify-between gap-3.5 rounded-[24px] border border-[#222220] bg-[#0B0B0B] p-4 text-[#F5F2EB] shadow-[0_20px_48px_rgba(0,0,0,0.18)] will-change-transform sm:p-5"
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

        {/* Structured Responsive Editorial Footer */}
        <footer className="border-t border-[#111111]/10 bg-[#FAF8F3]/70 py-12 dark:border-white/10 dark:bg-[#0D0D0C]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
              {/* Brand & Social Column */}
              <div className="md:col-span-5">
                <a
                  href="#top"
                  className="inline-block font-display text-xl font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]"
                >
                  {OWNER_PROFILE.name}
                </a>
                <p className="mt-1.5 font-mono text-xs text-[#5A5A52] dark:text-[#A3A39C]">
                  {OWNER_PROFILE.role} · {OWNER_PROFILE.degree}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={OWNER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub (@Ivanne359)"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#C8FA19] dark:border-white/15 dark:bg-[#151513] dark:text-[#F5F2EB] dark:hover:border-[#C8FA19] dark:hover:bg-[#C8FA19] dark:hover:text-[#111111]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={OWNER_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#C8FA19] dark:border-white/15 dark:bg-[#151513] dark:text-[#F5F2EB] dark:hover:border-[#C8FA19] dark:hover:bg-[#C8FA19] dark:hover:text-[#111111]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://x.com/ivannetripoli"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#C8FA19] dark:border-white/15 dark:bg-[#151513] dark:text-[#F5F2EB] dark:hover:border-[#C8FA19] dark:hover:bg-[#C8FA19] dark:hover:text-[#111111]"
                  >
                    <Twitter className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${OWNER_PROFILE.email}`}
                    aria-label="Email Ivanne Tripoli"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#C8FA19] dark:border-white/15 dark:bg-[#151513] dark:text-[#F5F2EB] dark:hover:border-[#C8FA19] dark:hover:bg-[#C8FA19] dark:hover:text-[#111111]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Clean Multi-Column Navigation Grid */}
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
                    Explore
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm font-medium text-[#2A2A27] dark:text-[#D9D9D2]">
                    <li>
                      <a href="#about" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        About
                      </a>
                    </li>
                    <li>
                      <a href="#skills" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        Skills
                      </a>
                    </li>
                    <li>
                      <a href="#work" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        Projects
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
                    Credentials
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm font-medium text-[#2A2A27] dark:text-[#D9D9D2]">
                    <li>
                      <a href="#github" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        GitHub
                      </a>
                    </li>
                    <li>
                      <a href="#certifications" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        Certifications
                      </a>
                    </li>
                    <li>
                      <a href="#industry-visits" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        Industry Visits
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#5A5A52] dark:text-[#A3A39C]">
                    Connect
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm font-medium text-[#2A2A27] dark:text-[#D9D9D2]">
                    <li>
                      <a href="#contact" className="hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]">
                        Send Inquiry
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="text-left hover:text-[#111111] hover:underline dark:hover:text-[#C8FA19]"
                      >
                        Resume
                      </button>
                    </li>
                    <li>
                      <a
                        href={`mailto:${OWNER_PROFILE.email}`}
                        className="break-all font-mono text-xs text-[#4A4A45] hover:text-[#111111] hover:underline dark:text-[#B5B5AE] dark:hover:text-[#C8FA19]"
                      >
                        {OWNER_PROFILE.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Copyright & Back-to-Top Bar */}
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-[#111111]/10 pt-6 dark:border-white/10">
              <div className="font-mono text-xs text-[#5A5A52] tabular-nums dark:text-[#A3A39C]">
                © {new Date().getFullYear()} {OWNER_PROFILE.name}
              </div>

              <a
                href="#top"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#111111]/15 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:border-white/15 dark:bg-[#151513] dark:text-[#F5F2EB] dark:hover:bg-white/10"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
