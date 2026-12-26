import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { EASE_EDITORIAL } from '../data/koraData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: EASE_EDITORIAL },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      {/* ===== NEW: Subtle Ambient Grid Background (fills empty cream space) ===== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#111827_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.04]"
      />

      {/* ===== NEW: 12-Column Split Hero Layout ===== */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Headline, Subheading, CTAs, and Trust Points */}
        <div className="lg:col-span-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.15}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-slate shadow-xs"
          >
            <span className="h-2 w-2 rounded-full bg-forest" />
            Now booking Q1 2027 projects
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.23}
            className="font-display text-4xl font-bold tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]"
          >
            We build digital experiences that turn visitors into clients.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.31}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg"
          >
            Strategy, branding, and fast custom websites for ambitious small
            businesses—launched in weeks, not months.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.39}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-forest-hover active:scale-[0.98]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-medium text-charcoal transition-all hover:border-charcoal/30 hover:bg-cream"
            >
              View Our Work
            </a>
          </motion.div>

          {/* ===== NEW: Compact Trust Checklist ===== */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.47}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/80 pt-6 text-xs font-medium text-slate"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
              2-week typical launch
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
              Clean custom code
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
              Mobile-first design
            </span>
          </motion.div>
        </div>

        {/* Right Column: Studio Photo + Floating Metric Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1.35}
          className="relative lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_60px_-24px_rgba(17,24,39,0.16)]">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
              alt="Minimalist sunlit design studio workspace"
              className="h-[340px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              loading="eager"
            />
          </div>

          {/* ===== NEW: Floating Highlight Card ===== */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.6, ease: EASE_EDITORIAL }}
            className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-[0_16px_40px_-16px_rgba(17,24,39,0.14)] sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest/10 text-forest">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">
                +112% Avg. Inquiry Lift
              </p>
              <p className="text-xs text-slate">
                Across recent small business redesigns
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}