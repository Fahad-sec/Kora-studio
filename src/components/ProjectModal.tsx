import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EASE_EDITORIAL } from '../data/koraData';
import type { CaseStudy } from '../data/koraData';

interface ProjectModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E5E7EB] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#111827] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#FAF9F6]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                  <span className="text-[#1F4E3D]">{project.client}</span>
                  <span>•</span>
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-4 sm:p-5">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-2xl font-semibold text-[#111827] tabular-nums sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="text-xs text-[#6B7280]">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#1F4E3D]">
                    The Challenge
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">
                    {project.challenge}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#1F4E3D]">
                    Our Solution
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#111827]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1F4E3D] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#173B2E]"
                >
                  Start a similar project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}