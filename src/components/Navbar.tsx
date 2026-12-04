import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'GitHub', href: '#github' },
  { label: 'Credentials', href: '#certifications' },
];

const MOBILE_MENU_ITEMS = [
  ...NAV_ITEMS,
  { label: 'Contact', href: '#contact' },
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
    <header className="sticky top-0 z-40 border-b border-[#111111]/10 bg-[#F5F2EB]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#0A0A0A]/92">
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

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#111111]/15 text-[#111111] hover:bg-[#111111]/5 md:hidden dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#111111] dark:bg-[#C8FA19]"
      />

      {/* Clean, Simple Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-[74px] bottom-0 z-30 bg-black/25 md:hidden"
            />

            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full z-40 border-b border-[#111111]/12 bg-[#F5F2EB] px-4 py-3 shadow-[0_16px_32px_rgba(0,0,0,0.12)] md:hidden dark:border-white/12 dark:bg-[#0A0A0A]"
            >
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-[#111111]/8 dark:divide-white/8"
              >
                {MOBILE_MENU_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center px-2 text-base font-semibold text-[#111111] transition-colors hover:text-[#111111]/70 dark:text-[#F5F2EB] dark:hover:text-[#C8FA19]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
