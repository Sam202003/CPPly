import { motion } from "motion/react";
import { ArrowRight, Layers, Leaf, Shield, Target } from "lucide-react";
import livingRoom from "@/assets/livingroom.png";
import plywoodLayers from "@/assets/plywoodpanellayers.png";
import { assetUrl, cn } from "@/lib/utils";

const gold = "#C5A47A";

const features = [
  {
    icon: Shield,
    title: "Engineered for Strength",
    description: "Built to perform. Designed to last.",
  },
  {
    icon: Layers,
    title: "No Core Gaps",
    description: "100% 8x4 ft core and panel.",
  },
  {
    icon: Target,
    title: "Precision Manufacturing",
    description: "India's first fully automatic plywood plant.",
  },
  {
    icon: Leaf,
    title: "Honestly Built",
    description: "Quality that's visible. Values that aren't.",
  },
] as const;

/** Chapter 02 — Inside the Wall */
export function InsideTheWall() {
  return (
    <section id="dissolve" className="relative min-h-screen overflow-hidden bg-charcoal">
      <img
        src={assetUrl(livingRoom)}
        alt="Luxury living room with wood media wall and warm ambient lighting"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/55 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/25" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1400px] flex-col justify-between px-6 py-10 md:px-10 lg:px-14 lg:py-12">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary">
              Chapter 02 – Inside the Wall
            </p>

            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white">
              Beauty Is Visible.
              <br />
              <span style={{ color: gold }}>Strength Is Engineered.</span>
            </h2>

            <p className="mt-6 max-w-md text-[0.92rem] leading-[1.8] text-white/72">
              Behind every flawless finish lies precision, technology and the strength you can count
              on.
            </p>

            <a
              href="#engineering"
              className="group mt-8 inline-flex items-center gap-3 border-b border-primary pb-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white transition-colors hover:text-primary"
            >
              Explore Inside
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <img
              src={assetUrl(plywoodLayers)}
              alt="Exploded view of CP Ply panel layers: premium veneer, core, bonding and balancing layer"
              className="w-full max-w-[min(100%,36rem)] object-contain"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl border border-white/8 bg-charcoal/55 px-4 py-5 backdrop-blur-md sm:px-6 sm:py-6 lg:mt-10"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={cn(
                    "flex items-start gap-4 lg:px-5",
                    index > 0 && "sm:max-lg:border-t sm:max-lg:border-white/8 sm:max-lg:pt-6",
                    index % 2 === 1 && "sm:max-lg:border-l sm:max-lg:border-white/8 sm:max-lg:pl-6",
                    index > 0 && "lg:border-l lg:border-white/8",
                  )}
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: gold }} strokeWidth={1.4} />
                  <div className="min-w-0">
                    <p className="text-[0.68rem] font-bold uppercase leading-tight tracking-[0.14em] text-white">
                      {feature.title}
                    </p>
                    <p className="mt-1.5 text-[0.76rem] leading-relaxed text-white/55">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
