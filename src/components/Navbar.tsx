import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'GitHub', href: '#github' },
  { label: 'Credentials', href: '#certifications' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
          className="font-display text-lg font-black tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#F5F2EB] dark:focus-visible:outline-[#C8FA19]"
        >
          Ivanne Tripoli
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4A4A45] underline-offset-4 transition-colors duration-150 hover:text-[#111111] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] dark:text-[#A3A39C] dark:hover:text-[#F5F2EB] dark:focus-visible:outline-[#C8FA19]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold tracking-tight text-[#F5F2EB] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#242422] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:bg-[#C8FA19] dark:text-[#111111] dark:hover:bg-[#d7ff47] dark:focus-visible:outline-[#C8FA19]"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111]/5 md:hidden dark:border-white/15 dark:text-[#F5F2EB] dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#111111]/10 bg-[#F5F2EB] px-4 py-5 md:hidden dark:border-white/10 dark:bg-[#0A0A0A]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold text-[#111111] transition-colors hover:bg-[#111111]/5 dark:text-[#F5F2EB] dark:hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#111111]/10 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#111111]/20 px-4 py-2 text-sm font-semibold text-[#111111] dark:border-white/20 dark:text-[#F5F2EB]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#111111] px-5 py-2 text-sm font-bold text-[#F5F2EB] dark:bg-[#C8FA19] dark:text-[#111111]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
