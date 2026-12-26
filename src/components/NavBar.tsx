import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EASE_EDITORIAL } from '../data/koraData';

// ===== NEW: Route links aligned with src/pages/ =====
const PAGE_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Automatically close mobile menu when navigating to a new page
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-cream/90 backdrop-blur-md border-b border-border/80'
          : 'bg-cream border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* ===== NEW: Custom Geometric Monogram Logo + Wordmark ===== */}
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-cream transition-transform duration-300 group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 5V19M7 12L17 5M11 9.5L17.5 19"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-extrabold tracking-[0.14em] text-charcoal uppercase">
              Kora
            </span>
            <span className="text-[10px] font-medium tracking-[0.22em] text-slate uppercase">
              Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {PAGE_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-forest font-semibold'
                    : 'text-slate hover:text-charcoal'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Hamburger Button */}
        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-forest-hover active:scale-[0.98] sm:inline-flex"
          >
            Book a Call
          </Link>

          {/* ===== NEW: Mobile Menu Toggle ===== */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-charcoal transition-colors hover:bg-cream md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* ===== NEW: Animated Mobile Navigation Drawer ===== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-t border-border bg-cream md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {PAGE_LINKS.map((link) => {
                const active = pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? 'bg-forest/10 text-forest'
                        : 'text-charcoal hover:bg-surface'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                to="/contact"
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-forest px-5 py-3.5 text-sm font-medium text-white transition-all hover:bg-forest-hover active:scale-[0.98]"
              >
                Book a Call
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}