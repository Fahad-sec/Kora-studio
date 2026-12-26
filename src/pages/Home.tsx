import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { StatsStrip } from '../components/StatsStrip';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { EASE_EDITORIAL } from '../data/koraData';

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
    >
      <Hero />
      <StatsStrip />
      <Services />
      <Testimonials />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#111827] px-8 py-12 text-white sm:px-12 sm:py-16 md:flex-row md:items-center">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7F3D0]">
              Ready to Start
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something that turns visitors into clients.
            </h2>
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              Fixed scope, direct collaboration, and launch-ready code in weeks—not months.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#A7F3D0]"
            >
              Book a Call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/50"
            >
              View Work
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}