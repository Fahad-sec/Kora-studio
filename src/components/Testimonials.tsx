import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/koraData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="py-24 border-t border-[#E5E7EB] bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1F4E3D]">
              Client Feedback
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Words from the people we ship with.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827] hover:border-[#1F4E3D] hover:text-[#1F4E3D] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827] hover:border-[#1F4E3D] hover:text-[#1F4E3D] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-[#FAF9F6] border border-[#E5E7EB] rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <Quote className="w-12 h-12 text-[#1F4E3D]/10 absolute top-8 right-8 hidden sm:block" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-0.5" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#1F4E3D] text-[#1F4E3D]"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-[#1F4E3D] bg-[#1F4E3D]/10 px-3 py-1 rounded-full">
                  {current.metric}
                </span>
              </div>

              <blockquote className="text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight leading-snug text-[#111827] max-w-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                {failedAvatars[current.id] ? (
                  <div className="w-12 h-12 rounded-full bg-[#1F4E3D] text-white flex items-center justify-center text-sm font-semibold">
                    {getInitials(current.author)}
                  </div>
                ) : (
                  <img
                    src={current.avatar}
                    alt={current.author}
                    onError={() =>
                      setFailedAvatars((prev) => ({ ...prev, [current.id]: true }))
                    }
                    className="w-12 h-12 rounded-full object-cover object-top border border-[#E5E7EB]"
                  />
                )}
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {current.author}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    {current.role}, {current.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  isActive
                    ? 'bg-white border-[#1F4E3D] shadow-sm'
                    : 'bg-transparent border-[#E5E7EB] hover:border-[#111827]/30'
                }`}
              >
                <p className="text-sm font-semibold text-[#111827]">{item.author}</p>
                <p className="text-xs text-[#6B7280]">{item.company} &bull; {item.metric}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}