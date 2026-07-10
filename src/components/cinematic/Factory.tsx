import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import factory from "@/assets/factory.jpg";
import { assetUrl } from "@/lib/utils";

const facts = [
  { value: "1987", label: "Founded" },
  { value: "100%", label: "Fully Automated Plant" },
  { value: "±0.1 mm", label: "Precision Manufacturing" },
  { value: "Zero", label: "Core Gaps" },
];

/** Scene 9 — the factory */
export function Factory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-charcoal">
      <motion.img
        src={assetUrl(factory)}
        alt="Aerial view of the CP Ply automated manufacturing plant at dusk"
        width={1920}
        height={1080}
        loading="lazy"
        style={{ y, scale: 1.15 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/55" />
      <div className="relative z-10 flex min-h-screen flex-col justify-between px-8 py-24 md:px-14">
        <div>
          <motion.p
            className="eyebrow text-primary"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            Chapter 04 — Where It Begins
          </motion.p>
          <motion.h2
            className="headline-scene mt-4 max-w-2xl text-charcoal-foreground"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Logs In.
            <br />
            Perfection Out.
          </motion.h2>
        </div>
        <div className="grid grid-cols-2 gap-10 border-t border-charcoal-foreground/15 pt-10 md:grid-cols-4">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15 }}
            >
              <p className="font-display text-3xl font-light text-charcoal-foreground md:text-4xl">
                {f.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-charcoal-foreground/50">
                {f.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
