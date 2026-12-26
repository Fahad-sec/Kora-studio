import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CLIENT_LOGOS, STATS } from '../data/koraData';
import type { StudioStat } from '../data/koraData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function CountUpValue({ stat, active }: { stat: StudioStat; active: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(stat.target * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, stat.target]);

  const decimals = stat.decimals ?? 0;
  const formatted = displayValue.toFixed(decimals);

  return (
    <span>
      {stat.prefix ?? ''}
      {formatted}
      {stat.suffix ?? ''}
    </span>
  );
}

export function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="py-14 border-y border-[#E5E7EB] bg-white"
      aria-label="Studio performance highlights"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EDITORIAL }}
              className="space-y-2"
            >
              <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] tabular-nums">
                <CountUpValue stat={stat} active={isInView} />
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + idx * 0.08, ease: EASE_EDITORIAL }}
                className="h-[2px] w-10 bg-[#1F4E3D] origin-left"
              />
              <p className="text-sm font-medium text-[#111827]">{stat.label}</p>
              <p className="text-xs text-[#6B7280] leading-relaxed">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5E7EB] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-widest text-[#6B7280]">
            Trusted by founders &amp; teams at
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {CLIENT_LOGOS.map((client) => (
              <span
                key={client}
                className="text-sm font-semibold tracking-tight text-[#111827]/55 hover:text-[#1F4E3D] transition-colors"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}