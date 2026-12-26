import { motion } from 'framer-motion';
import { Team } from '../components/Team';
import { CORE_VALUES, EASE_EDITORIAL } from '../data/koraData';

export function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="pt-20"
    >
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
            About Kora Studio
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl">
            Small senior team. Editorial standards. Zero bloat.
          </h1>
          <p className="text-base leading-relaxed text-[#6B7280] sm:text-lg">
            We started Kora Studio to give growing businesses direct access to
            thoughtful design and clean frontend engineering—without the slow
            timelines, bloated templates, or handoffs of a traditional agency.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CORE_VALUES.map((value, idx) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-7"
            >
              <span className="text-xs font-semibold text-[#1F4E3D]">
                0{idx + 1}
              </span>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#111827]">
                {value.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <Team />
    </motion.div>
  );
}