import { motion } from "motion/react";
import pandaSuit from "@/assets/panda-suit.jpg";
import { assetUrl } from "@/lib/utils";

/** Scene 8 — meet the Panda */
export function Panda() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-32 md:py-0">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-8 md:min-h-screen md:grid-cols-2 md:px-14">
        <div className="order-2 md:order-1">
          <motion.p
            className="eyebrow text-primary"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            The Face of CP Ply
          </motion.p>
          <motion.h2
            className="headline-scene mt-4 text-charcoal-foreground"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Strength
            <br />
            Has a Face.
          </motion.h2>
          <motion.p
            className="mt-8 font-display text-xl font-light leading-relaxed text-charcoal-foreground/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            Calm Outside.
            <br />
            Strong Inside.
          </motion.p>
        </div>
        <motion.div
          className="order-1 md:order-2"
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={assetUrl(pandaSuit)}
            alt="The CP Ply panda in a tailored black suit"
            width={1200}
            height={1504}
            loading="lazy"
            className="mx-auto max-h-[80vh] w-auto rounded-sm object-cover shadow-elegant"
          />
        </motion.div>
      </div>
    </section>
  );
}
