import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Layers, Leaf, Shield, Target } from "lucide-react";
import layersPly from "@/assets/layersply.png";
import { cn } from "@/lib/utils";

const gold = "#C5A47A";

const features = [
  {
    icon: Shield,
    title: "Built for Strength",
    description: "Designed to perform.",
  },
  {
    icon: Layers,
    title: "No Core Gaps",
    description: "100% 8x4 ft core and panel.",
  },
  {
    icon: Target,
    title: "Precision Manufacturing",
    description: "India's first fully automatic plant.",
  },
  {
    icon: Leaf,
    title: "Honestly Built",
    description: "Quality that's visible, values that aren't.",
  },
] as const;

const layerSpecs = [
  {
    title: "100% 8x4 Core",
    description: "Full size core and panel for unmatched strength.",
  },
  {
    title: "Zero Core Gaps",
    description: "Precision calibrated for perfect bonding.",
  },
  {
    title: "Premium Hardwood",
    description: "Carefully selected for durability & beauty.",
  },
  {
    title: "NFIT Technology",
    description: "Stronger bond. Longer life.",
  },
  {
    title: "WBRT Technology",
    description: "Boil, water & termite resistant treatment.",
  },
  {
    title: "VPT Treatment",
    description: "Vacuum Pressure Treatment for deeper protection.",
  },
] as const;

function WoodRings() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute right-0 top-0 h-56 w-56 text-[#C5A47A]/10 md:h-72 md:w-72"
      viewBox="0 0 200 200"
      fill="none"
    >
      {[20, 35, 50, 65, 80, 95, 110].map((r) => (
        <circle key={r} cx="160" cy="40" r={r} stroke="currentColor" strokeWidth="0.6" />
      ))}
    </svg>
  );
}

/** Chapter 03 — Engineering Every Layer */
export function Engineering() {
  return (
    <section
      id="engineering"
      className="relative min-h-screen overflow-hidden bg-[#0b0b0b]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_42%,rgba(197,164,122,0.16),transparent_46%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/25 via-transparent to-charcoal/85" />
      <WoodRings />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1500px] lg:grid-cols-[minmax(19rem,24rem)_1fr]">
        <div className="flex flex-col justify-between px-6 py-10 md:px-10 lg:px-12 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-3 h-px w-8 bg-primary" />
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary">
              Chapter 03
            </p>

            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
              Engineering
              <br />
              <span style={{ color: gold }}>Every Layer.</span>
            </h2>

            <p className="mt-6 max-w-sm text-[0.9rem] leading-[1.8] text-white/60">
              One sheet. Six invisible decisions. Each layer is selected, treated and bonded with
              the precision of an instrument.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 hidden rounded-xl border border-[#C5A47A]/20 bg-charcoal/40 p-4 backdrop-blur-sm lg:block"
          >
            <div className="grid grid-cols-4 gap-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="min-w-0">
                    <Icon className="h-4 w-4" style={{ color: gold }} strokeWidth={1.4} />
                    <p className="mt-2 text-[0.54rem] font-bold uppercase leading-tight tracking-[0.1em] text-white">
                      {feature.title}
                    </p>
                    <p className="mt-1 text-[0.62rem] leading-relaxed text-white/45">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex items-center gap-4 lg:mt-10"
          >
            <a
              href="#dissolve"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary"
              aria-label="Previous chapter"
            >
              <ChevronLeft className="h-4 w-4" />
            </a>
            <div className="flex items-end gap-1">
              <span className="font-display text-4xl leading-none text-primary">03</span>
              <span className="pb-1 text-sm text-white/35">/ 04</span>
            </div>
            <a
              href="#water"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary hover:text-primary"
              aria-label="Next chapter"
            >
              <ChevronRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center px-4 py-8 lg:px-8 lg:py-10 xl:px-12"
        >
          <img
            src={layersPly}
            alt="Exploded CP Ply layers showing premium hardwood, core, NFIT, WBRT and VPT treatments"
            className="max-h-[min(82vh,48rem)] w-full max-w-[56rem] object-contain"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="border-t border-white/8 bg-charcoal/35 px-6 py-5 backdrop-blur-sm lg:hidden"
      >
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-5 sm:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={cn(index > 0 && "sm:border-l sm:border-white/8 sm:pl-4")}
              >
                <Icon className="h-4 w-4" style={{ color: gold }} strokeWidth={1.4} />
                <p className="mt-2 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-white">
                  {feature.title}
                </p>
                <p className="mt-1 text-[0.68rem] text-white/45">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-6 grid max-w-[1500px] gap-4 sm:grid-cols-2">
          {layerSpecs.map((spec) => (
            <div key={spec.title} className="border-l border-white/10 pl-4">
              <p
                className="text-[0.62rem] font-bold uppercase tracking-[0.14em]"
                style={{ color: gold }}
              >
                {spec.title}
              </p>
              <p className="mt-1.5 text-[0.76rem] leading-relaxed text-white/55">
                {spec.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
