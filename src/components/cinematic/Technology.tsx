import { motion } from "motion/react";

function NfitGraphic() {
  return (
    <svg viewBox="0 0 200 140" className="h-36 w-full text-primary" fill="none" aria-hidden>
      {[
        [30, 40], [70, 24], [120, 36], [170, 50],
        [46, 90], [100, 74], [150, 96], [80, 118],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 5 : 3}
          fill="currentColor"
          className="animate-pulse-node"
          style={{ animationDelay: `${i * 0.35}s` }}
        />
      ))}
      <path
        d="M30 40 L70 24 L120 36 L170 50 M30 40 L46 90 L100 74 L120 36 M100 74 L150 96 L170 50 M46 90 L80 118 L150 96"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.45"
      />
    </svg>
  );
}

function WbrtGraphic() {
  return (
    <svg viewBox="0 0 200 140" className="h-36 w-full" fill="none" aria-hidden>
      <rect x="20" y="104" width="160" height="16" rx="2" className="text-foreground/25" fill="currentColor" />
      <rect x="20" y="100" width="160" height="4" rx="1" className="text-primary" fill="currentColor" opacity="0.7" />
      {[50, 90, 130].map((x, i) => (
        <g key={x} className="animate-drop-bounce text-primary" style={{ animationDelay: `${i * 0.7}s` }}>
          <circle cx={x} cy={84} r="6" fill="currentColor" opacity="0.85" />
          <circle cx={x + 10} cy={92} r="3" fill="currentColor" opacity="0.5" />
        </g>
      ))}
      <path
        d="M40 60 Q60 90 84 96 M150 52 Q140 84 118 96"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="3 4"
        className="text-primary"
        opacity="0.5"
      />
    </svg>
  );
}

function VptGraphic() {
  return (
    <svg viewBox="0 0 200 140" className="h-36 w-full" fill="none" aria-hidden>
      <rect x="40" y="30" width="120" height="80" rx="8" stroke="currentColor" strokeWidth="1" className="text-foreground/40" />
      <rect x="70" y="62" width="60" height="14" rx="2" className="wood-layer text-primary" fill="currentColor" opacity="0.85" />
      {[
        { d: "M100 38 L100 54", delay: 0 },
        { d: "M100 102 L100 84", delay: 0.4 },
        { d: "M50 70 L64 70", delay: 0.8 },
        { d: "M150 70 L136 70", delay: 1.2 },
      ].map((a, i) => (
        <g key={i} className="animate-pulse-node text-primary" style={{ animationDelay: `${a.delay}s` }}>
          <path d={a.d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" markerEnd="none" />
        </g>
      ))}
      <circle cx="100" cy="70" r="34" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 5" className="text-primary" opacity="0.5" />
    </svg>
  );
}

const cards = [
  {
    code: "NFIT",
    title: "Nano Fibre Integration",
    copy: "Nano-scale fibres interlock every veneer, turning six layers into one continuous structure.",
    Graphic: NfitGraphic,
  },
  {
    code: "WBRT",
    title: "Water Barrier Resin",
    copy: "A molecular barrier that makes water slide away before it can ever settle in.",
    Graphic: WbrtGraphic,
  },
  {
    code: "VPT",
    title: "Vacuum Pressure Treatment",
    copy: "Every core is treated in a sealed pressure chamber — protection that runs all the way through.",
    Graphic: VptGraphic,
  },
];

/** Scene 10 — technology, floating glass cards */
export function Technology() {
  return (
    <section id="technology" className="bg-secondary py-32 md:py-44">
      <div className="mx-auto max-w-6xl px-8 md:px-14">
        <motion.p
          className="eyebrow text-primary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Chapter 05 — The Science
        </motion.p>
        <motion.h2
          className="headline-scene mt-4 max-w-2xl text-foreground"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Invisible Strength.
          <br />
          Visible Perfection.
        </motion.h2>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.article
              key={card.code}
              className="glass-card animate-float-slow rounded-lg p-8"
              style={{ animationDelay: `${i * 1.2}s` }}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, delay: i * 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <card.Graphic />
              <p className="mt-6 font-display text-sm font-semibold tracking-[0.3em] text-primary">
                {card.code}
              </p>
              <h3 className="mt-2 font-display text-xl font-light text-foreground">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
