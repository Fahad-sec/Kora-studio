import { motion } from 'framer-motion';
import { Palette, Code2, TrendingUp } from 'lucide-react';
import { EASE_EDITORIAL, SERVICES } from '../data/koraData';

const ICONS = [Palette, Code2, TrendingUp];

export function Services() {
  return (
    /* ===== NEW: Dark Forest Contrast Section (breaks up cream Hero & Stats) ===== */
    <section
      id="services"
      className="bg-forest py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
              Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Everything you need to launch and look established.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/75">
            Focused packages built around clarity, speed, and conversion—no
            bloated retainers or unnecessary plugins.
          </p>
        </div>

        {/* ===== NEW: Numbered Editorial Service Cards ===== */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-white/15 bg-white/[0.06] p-8 backdrop-blur-xs transition-all duration-300 hover:border-white/30 hover:bg-white/[0.1]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-cream group-hover:text-forest">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-white/45">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}