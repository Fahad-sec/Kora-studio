import { motion } from 'framer-motion';
import { CASE_STUDIES } from '../data/koraData';

export function CaseStudies() {
  return (
    <section id="work" className="py-24 border-t border-[#E5E7EB] bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1F4E3D]">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Proof over promises.
            </h2>
          </div>
          <p className="text-sm text-[#6B7280] max-w-sm">
            Representative builds showing how design discipline and clean
            frontend engineering move real business metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className="group space-y-5"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#FAF9F6]">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#111827]/85 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                  <span className="text-[#1F4E3D]">{study.client}</span>
                  <span>•</span>
                  <span>{study.category}</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#111827]">
                  {study.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  {study.summary}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#E5E7EB]">
                  {study.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-2xl font-semibold text-[#111827] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-[#6B7280]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}