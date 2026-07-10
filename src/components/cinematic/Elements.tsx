import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Clock,
  Droplets,
  Flame,
  Layers,
  Leaf,
  Link2,
  Shield,
  ShieldCheck,
  X,
} from "lucide-react";
import { useRef } from "react";
import waterMacro from "@/assets/water-macro.jpg";
import fireNormal from "@/assets/fire-normal.jpg";
import fireCpply from "@/assets/fire-cpply.jpg";
import pressure from "@/assets/pressure.jpg";
import { assetUrl, cn } from "@/lib/utils";

const gold = "#C5A47A";

const waterFeatures = [
  { icon: Droplets, label: "Low Water Absorption" },
  { icon: ShieldCheck, label: "Swell Resistant" },
  { icon: Layers, label: "Long Lasting Strength" },
  { icon: Leaf, label: "Built for Every Climate" },
] as const;

const cpPlyFireFeatures = [
  { icon: Flame, label: "Fire Resistant" },
  { icon: Link2, label: "Strong Bonding" },
  { icon: Clock, label: "Long Term Durability" },
] as const;

/** WBRT Technology — water resistance */
export function Water() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="water" ref={ref} className="relative min-h-screen overflow-hidden bg-charcoal">
      <motion.img
        src={assetUrl(waterMacro)}
        alt="Water droplets on a CP Ply surface demonstrating WBRT resistance"
        width={1600}
        height={1000}
        loading="lazy"
        style={{ y, scale: 1.12 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/88 via-charcoal/45 to-charcoal/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-charcoal/30" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1400px] items-center gap-12 px-6 py-16 md:px-10 lg:grid-cols-[1fr_auto] lg:gap-20 lg:px-14 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary">
            WBRT Technology —
          </p>

          <h2 className="mt-5 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
            Water Never
            <br />
            <span style={{ color: gold }}>Gets a Say.</span>
          </h2>

          <p className="mt-6 max-w-md text-[0.92rem] leading-[1.85] text-white/72">
            Our WBRT technology creates a shield that resists water absorption and swelling, keeping
            your spaces beautiful for years.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80">
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/80">
              Engineered to Resist
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xs lg:max-w-sm"
        >
          {waterFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.label}
                className={cn(
                  "flex items-center gap-4 py-5",
                  index > 0 && "border-t border-primary/35",
                )}
              >
                <Icon className="h-5 w-5 shrink-0 text-white/75" strokeWidth={1.3} />
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/85">
                  {feature.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/** Fire resistance — ordinary ply vs CP Ply */
export function Fire() {
  const panelContentClass =
    "relative z-10 flex min-h-[50vh] w-full items-center px-8 py-14 md:min-h-screen md:px-12 lg:px-16 xl:px-20";
  const textBlockClass = "w-full max-w-[21rem]";
  const bodyClass = "mt-5 min-h-[5.25rem] text-[0.9rem] leading-[1.8]";
  const footerClass = "mt-8 flex items-center border-t border-white/12 pt-7";

  return (
    <section id="fire" className="relative grid min-h-screen bg-charcoal md:grid-cols-2">
      <motion.div
        className="relative overflow-hidden"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={assetUrl(fireNormal)}
          alt="Ordinary plywood burning under fire"
          width={960}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/40 to-charcoal/25" />

        <div className={panelContentClass}>
          <div className={textBlockClass}>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary">
              Ordinary Ply —
            </p>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
              Surrenders.
            </h2>

            <p className={cn(bodyClass, "text-white/65")}>
              Ordinary plywood weakens under fire. Heat breaks it down, layer by layer. Safety.
              Durability. Gone.
            </p>

            <div className={footerClass}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/70">
                <X className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <p className="ml-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-white/75">
                Weak Bonding
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="relative overflow-hidden border-t border-white/8 md:border-l md:border-t-0"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={assetUrl(fireCpply)}
          alt="CP Ply surface staying composed under extreme heat"
          width={960}
          height={1200}
          loading="lazy"
          className="absolute bottom-0 left-[-6%] h-[112%] w-[118%] max-w-none object-cover object-[18%_100%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/20" />

        <div className={panelContentClass}>
          <div className="w-full max-w-[26rem]">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary">
              CP Ply —
            </p>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
              Stays <span style={{ color: gold }}>Composed.</span>
            </h2>

            <p className={cn(bodyClass, "text-white/72")}>
              Engineered with advanced technology that holds strong even under extreme heat and
              pressure.
            </p>

            <div className={cn(footerClass, "flex-wrap justify-start gap-x-6 gap-y-4 lg:justify-between lg:gap-4")}>
              {cpPlyFireFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.label} className="flex min-w-0 items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-white/75" strokeWidth={1.3} />
                    <p className="text-[0.54rem] font-semibold uppercase leading-tight tracking-[0.14em] text-white/80">
                      {feature.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const stats = [
  { value: "300 kg", label: "Static load, single sheet" },
  { value: "0.0 mm", label: "Permanent deflection" },
  { value: "IS 303", label: "Standards — exceeded" },
];

/** Scene 7 — pressure */
export function Pressure() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-charcoal">
      <motion.img
        src={assetUrl(pressure)}
        alt="Industrial press testing CP Ply under massive weight"
        width={1600}
        height={1000}
        loading="lazy"
        style={{ y, scale: 1.15 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-end pb-20">
        <div className="px-8 md:px-14">
          <motion.h2
            className="headline-scene text-charcoal-foreground"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Pressure Is
            <br />
            Just a Number.
          </motion.h2>
          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-8 border-t border-charcoal-foreground/15 pt-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.15 }}
              >
                <p className="font-display text-2xl font-light text-charcoal-foreground md:text-3xl">
                  {s.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-charcoal-foreground/50">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
