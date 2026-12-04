import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  wordmark: string;
  resumePath: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
];

const MOBILE_LINKS = [...NAV_LINKS, { label: 'Contact', href: '#contact' }];

export function Navbar({ wordmark, resumePath }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#EAE6DC]/15 bg-[#151515]/95 backdrop-blur-sm'
            : 'border-[#EAE6DC]/10 bg-[#151515]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            className="font-display text-sm font-bold tracking-[0.16em] text-[#EAE6DC] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#B5A58A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5A58A]"
          >
            {wordmark}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-sm font-medium text-[#EAE6DC]/80 transition-colors duration-150 hover:text-[#EAE6DC] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5A58A]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 bg-[#B5A58A] transition-all duration-200 group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA on desktop + Mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 border border-[#B5A58A]/50 bg-[#222222] px-4 py-2 text-xs font-medium tracking-wide text-[#EAE6DC] transition-colors duration-150 hover:border-[#B5A58A] hover:bg-[#B5A58A] hover:text-[#151515] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5A58A]"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center border border-[#EAE6DC]/20 bg-[#222222] px-3 py-2 text-xs font-medium tracking-wider text-[#EAE6DC] whitespace-nowrap shrink-0 min-h-[40px] min-w-[44px]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151515] md:hidden overflow-y-auto"
          >
            <div>
              <div className="flex h-16 items-center justify-between border-b border-[#EAE6DC]/12 px-5 sm:px-8">
                <a
                  href="#home"
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-sm font-bold tracking-[0.16em] text-[#EAE6DC] uppercase whitespace-nowrap shrink-0"
                >
                  {wordmark}
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center border border-[#EAE6DC]/20 bg-[#222222] px-3 py-2 text-xs font-medium text-[#EAE6DC] min-h-[40px] min-w-[44px]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation Links" className="px-6 pt-4 flex flex-col divide-y divide-[#EAE6DC]/10">
                {MOBILE_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between py-4 text-2xl font-display font-semibold tracking-tight text-[#EAE6DC] transition-colors hover:text-[#B5A58A]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tabular text-xs text-[#77766F]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-8 border-t border-[#EAE6DC]/15 px-6 py-6 flex flex-col gap-4">
              <a
                href={resumePath}
                download="Rakshan_HC_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#EAE6DC] px-5 py-3.5 text-sm font-medium text-[#151515] transition-colors hover:bg-[#B5A58A]"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#77766F]">
                B.Tech CSE (AI &amp; ML) · REVA University
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
