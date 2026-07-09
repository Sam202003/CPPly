import { motion } from "motion/react";

const milestones = [
  { year: "1987", note: "A single press. An honest promise." },
  { year: "1994", note: "First automated veneer line." },
  { year: "2003", note: "WBRT water barrier developed." },
  { year: "2012", note: "NFIT nano fibre patent." },
  { year: "2019", note: "Fully automated precision plant." },
  { year: "2026", note: "The next chapter begins." },
];

/** Scene 13 — legacy timeline */
export function Legacy() {
  return (
    <section id="legacy" className="overflow-hidden bg-secondary py-32 md:py-44">
      <div className="mx-auto max-w-6xl px-8 md:px-14">
        <motion.p
          className="eyebrow text-primary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Chapter 08 — The Legacy
        </motion.p>
        <motion.h2
          className="headline-scene mt-4 text-foreground"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          1987 → 2026.
          <br />
          Honestly Built, Always.
        </motion.h2>
      </div>

      <div className="no-scrollbar mt-20 flex gap-0 overflow-x-auto px-8 md:px-14">
        {milestones.map((m, i) => (
          <motion.div
            key={m.year}
            className="relative w-64 shrink-0 border-t border-foreground/20 pt-8 pr-10"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="absolute -top-[5px] left-0 block h-[9px] w-[9px] rounded-full bg-primary" />
            <p className="font-display text-4xl font-light text-foreground">{m.year}</p>
            <p className="mt-3 max-w-[180px] text-sm leading-relaxed text-muted-foreground">
              {m.note}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
