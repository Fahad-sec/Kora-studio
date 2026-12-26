import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/NavBar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Work } from './pages/Work';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { EASE_EDITORIAL } from './data/koraData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const BRAND_LETTERS = ['K', 'O', 'R', 'A'];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = isLoading ? 'hidden' : '';
    const timer = setTimeout(() => setIsLoading(false), 1600);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <div className="min-h-dvh overflow-x-hidden bg-cream text-charcoal selection:bg-forest/15 selection:text-forest">
      <ScrollToTop />

      {/* ===== NEW: Unique Orbital Ring + Split-Panel Intro Loader ===== */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, delay: 0.45 }}
            className="pointer-events-auto fixed inset-0 z-[100] flex items-center justify-center"
          >
            {/* Left curtain panel */}
            <motion.div
              initial={{ x: '0%' }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="absolute inset-y-0 left-0 w-1/2 bg-charcoal"
            />
            {/* Right curtain panel */}
            <motion.div
              initial={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="absolute inset-y-0 right-0 w-1/2 bg-charcoal"
            />

            {/* Centerpiece: Spinning Orbital Ring + K Monogram + Staggered Letters */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="relative z-10 flex flex-col items-center px-6 text-center text-cream"
            >
              {/* Orbital Ring Container */}
              <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
                {/* Outer dashed rotating halo */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: 'linear',
                  }}
                  className="absolute inset-0 rounded-full border border-dashed border-cream/25"
                />

                {/* Smooth sweeping forest-green arc */}
                <motion.svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full"
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.2,
                    ease: 'linear',
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#FAF9F6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="65 200"
                  />
                </motion.svg>

                {/* Subtle breathing glow behind monogram */}
                <motion.div
                  animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.25, 0.5, 0.25] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.8,
                    ease: 'easeInOut',
                  }}
                  className="absolute h-14 w-14 rounded-2xl bg-forest"
                />

                {/* Drawn K Monogram */}
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative z-10"
                >
                  <motion.path
                    d="M15 10V38M15 24L33 10M21.5 18.5L34 38"
                    stroke="#FAF9F6"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
                  />
                </svg>
              </div>

              {/* Staggered Letter-by-Letter Wordmark */}
              <div className="flex items-center gap-2 font-display text-lg font-extrabold tracking-[0.22em] uppercase sm:text-xl">
                {BRAND_LETTERS.map((letter, i) => (
                  <motion.span
                    key={letter}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.25 + i * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.55 }}
                  transition={{ duration: 0.5, delay: 0.65 }}
                  className="ml-1 text-xs font-medium tracking-[0.28em]"
                >
                  Studio
                </motion.span>
              </div>

              {/* Three-dot rhythmic pulse */}
              <div className="mt-4 flex items-center gap-1.5">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.9,
                      delay: dot * 0.16,
                      ease: 'easeInOut',
                    }}
                    className="h-1.5 w-1.5 rounded-full bg-cream/80"
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}