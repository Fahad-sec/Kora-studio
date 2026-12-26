import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Services as ServicesGrid } from '../components/Services';
import { FaqAccordion } from '../components/FaqAccordion';
import { EASE_EDITORIAL, PROCESS_STEPS } from '../data/koraData';

export function Services() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="pt-20"
    >
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-6 md:pt-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
            Services
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl">
            Focused craft built for speed, clarity, and growth.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#6B7280] sm:text-lg">
            Whether you need a complete brand and web launch or a targeted
            performance rescue sprint, every engagement ships on a fixed
            schedule with clean source code.
          </p>
        </div>
      </section>

      <ServicesGrid />

      <section className="border-y border-[#E5E7EB] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
              How We Work
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Our 4-step process.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-6"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#1F4E3D]">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[11px] font-medium text-[#6B7280]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
            FAQ
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Common questions.
          </h2>
        </div>

        <FaqAccordion />

        <div className="mt-12 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F4E3D] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#173B2E]"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </motion.div>
  );
}