import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectModal } from '../components/ProjectModal';
import {
  CASE_STUDIES,
  EASE_EDITORIAL,
  PROJECT_CATEGORIES,
} from '../data/koraData';
import type { CaseStudy, ProjectCategory } from '../data/koraData';

export function Work() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) => project.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="pt-20"
    >
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F4E3D]">
              Selected Work
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl">
              Proof over promises.
            </h1>
            <p className="text-base leading-relaxed text-[#6B7280] sm:text-lg">
              Filter by discipline and click any project to inspect the
              challenge, solution, and verified metrics.
            </p>
          </div>

          {/* Category filter pills with sliding layoutId indicator */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E5E7EB] bg-white p-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 rounded-full bg-[#1F4E3D]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((study) => (
              <motion.article
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                onClick={() => setSelectedProject(study)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all hover:border-[#1F4E3D]/40 hover:shadow-[0_20px_50px_-20px_rgba(17,24,39,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF9F6]">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#111827]/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                      <span className="text-[#1F4E3D]">{study.client}</span>
                      <span>•</span>
                      <span>{study.category}</span>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] text-[#111827] transition-colors group-hover:border-[#1F4E3D] group-hover:bg-[#1F4E3D] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
                    {study.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#6B7280]">
                    {study.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-4">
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
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.div>
  );
}