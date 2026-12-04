import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about', hint: 'Background & approach' },
  { label: 'Skills', href: '#skills', hint: 'Frontend, backend & design' },
  { label: 'Projects', href: '#work', hint: 'Selected works & case studies' },
  { label: 'GitHub', href: '#github', hint: 'Contributions & repositories' },
  { label: 'Credentials', href: '#certifications', hint: 'Certifications & visits' },
];

const MOBILE_MENU_ITEMS = [
  ...NAV_ITEMS,
  { label: 'Contact', href: '#contact', hint: 'Inquiries & social links' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#111111]/10 bg-[#F5F2EB]/92 backdrop-blur-md transition-colors duration-200 dark:border-white/10 dark:bg-[#0A0A0A]/92">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-black tracking-tight text-[#111111] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#F5F2EB] dark:focus-visible:outline-[#C8FA19]"
        >
          Ivanne Tripoli
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-[#4A4A45] transition-colors duration-150 hover:text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#A3A39C] dark:hover:text-[#F5F2EB] dark:focus-visible:outline-[#C8FA19]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#111111] transition-transform duration-200 ease-out group-hover:scale-x-100 dark:bg-[#C8FA19]"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#contact"
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold tracking-tight text-[#F5F2EB] hover:bg-[#242422] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d7ff47] dark:focus-visible:outline-[#C8FA19]"
          >
            Get in Touch
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            whileTap={{ scale: 0.94 }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors md:hidden ${
              mobileOpen
                ? 'border-[#111111] bg-[#111111] text-[#C8FA19] dark:border-[#C8FA19] dark:bg-[#C8FA19] dark:text-[#111111]'
                : 'border-[#111111]/15 bg-white/70 text-[#111111] hover:bg-[#111111]/5 dark:border-white/15 dark:bg-[#161614] dark:text-[#F5F2EB] dark:hover:bg-white/10'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 45, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -45, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Smooth Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#111111] dark:bg-[#C8FA19]"
      />

      {/* Restructured Editorial Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-[74px] bottom-0 z-30 bg-black/30 backdrop-blur-[2px] md:hidden"
            />

            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full z-40 border-b border-[#111111]/12 bg-[#F5F2EB] px-4 py-4 shadow-[0_20px_40px_rgba(0,0,0,0.14)] md:hidden dark:border-white/12 dark:bg-[#0A0A0A]"
            >
              <nav
                aria-label="Mobile navigation"
                className="overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAF8F3] divide-y divide-[#111111]/10 dark:border-white/12 dark:bg-[#131311] dark:divide-white/10"
              >
                {MOBILE_MENU_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: idx * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex min-h-[58px] items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-[#111111]/[0.04] active:bg-[#C8FA19]/25 dark:hover:bg-white/[0.04] dark:active:bg-[#C8FA19]/15"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#111111]/12 bg-white font-mono text-xs font-bold text-[#5A5A52] tabular-nums transition-colors group-hover:border-[#111111] group-hover:bg-[#C8FA19] group-hover:text-[#111111] dark:border-white/12 dark:bg-[#0B0B0B] dark:text-[#A3A39C] dark:group-hover:border-[#C8FA19] dark:group-hover:bg-[#C8FA19] dark:group-hover:text-[#111111]">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base font-black tracking-tight text-[#111111] dark:text-[#F5F2EB]">
                          {item.label}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[#5A5A52] dark:text-[#A3A39C]">
                          {item.hint}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#5A5A52] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111] dark:text-[#A3A39C] dark:group-hover:text-[#C8FA19]"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
