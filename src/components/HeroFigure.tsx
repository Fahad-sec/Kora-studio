import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, TrendingUp } from 'lucide-react';

export function HeroFigure() {
  return (
    <div className="relative w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center">
      {/* Rotating outer dashed orbital ring */}
      <motion.svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full text-[#1F4E3D]/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="200"
          cy="200"
          r="182"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <circle cx="200" cy="18" r="4" fill="#1F4E3D" />
      </motion.svg>

      {/* Main editorial card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[82%] bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-[0_24px_60px_-15px_rgba(17,24,39,0.08)]"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1F4E3D] animate-pulse" />
            <span className="text-xs font-medium tracking-wider uppercase text-[#6B7280]">
              Studio Output
            </span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#111827]" />
        </div>

        {/* Animated SVG line graph */}
        <svg viewBox="0 0 260 110" className="w-full h-28 overflow-visible mb-4">
          <defs>
            <linearGradient id="koraGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F4E3D" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1F4E3D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 0 90 Q 45 75, 80 62 T 165 40 T 260 12 L 260 110 L 0 110 Z"
            fill="url(#koraGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          />
          <motion.path
            d="M 0 90 Q 45 75, 80 62 T 165 40 T 260 12"
            fill="none"
            stroke="#1F4E3D"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          />
          <motion.circle
            cx="260"
            cy="12"
            r="5"
            fill="#1F4E3D"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5, type: 'spring', stiffness: 300 }}
          />
        </svg>

        <div className="flex items-end justify-between border-t border-[#E5E7EB] pt-4">
          <div>
            <p className="text-xs text-[#6B7280]">Avg. Conversion Lift</p>
            <p className="text-2xl font-semibold text-[#111827] tabular-nums">+42.8%</p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1F4E3D] bg-[#1F4E3D]/10 px-2.5 py-1 rounded-full">
            <TrendingUp className="w-3.5 h-3.5" />
            Q4
          </span>
        </div>
      </motion.div>

      {/* Floating top-right badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 right-2 z-20 bg-[#111827] text-white text-xs font-medium px-3.5 py-2 rounded-full shadow-lg flex items-center gap-1.5"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#A7F3D0]" />
        99.4% Lighthouse
      </motion.div>

      {/* Floating bottom-left pill */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-8 left-0 z-20 bg-white border border-[#E5E7EB] px-4 py-2.5 rounded-xl shadow-md"
      >
        <p className="text-[11px] uppercase tracking-wider text-[#6B7280]">Turnaround</p>
        <p className="text-sm font-semibold text-[#111827] tabular-nums">14 Days</p>
      </motion.div>
    </div>
  );
}