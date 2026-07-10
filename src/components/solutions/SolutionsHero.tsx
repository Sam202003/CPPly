"use client";

import { motion } from "motion/react";
import solutionsHeroBg from "@/assets/solutions1.png";
import { assetUrl } from "@/lib/utils";

const gold = "#C5A073";

export function SolutionsHero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat [background-position:center_right]"
        style={{ backgroundImage: `url(${assetUrl(solutionsHeroBg)})` }}
        aria-hidden
      />

      <div className="relative z-10 flex min-h-svh items-center px-6 pb-16 pt-28 md:px-12 lg:px-16 xl:px-24">
        <div className="w-full max-w-2xl">
          <motion.div
            className="mb-6 inline-flex flex-col"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
              style={{ color: gold }}
            >
              Our Solutions
            </p>
            <span className="mt-2.5 block h-px w-12" style={{ backgroundColor: gold }} aria-hidden />
          </motion.div>

          <motion.h1
            className="font-[family-name:var(--font-solutions-serif)] text-[clamp(2.35rem,5.2vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-white"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Crafted for{" "}
            <em className="font-semibold italic" style={{ color: gold }}>
              Every Space.
            </em>
            <br />
            Built for{" "}
            <em className="font-semibold italic" style={{ color: gold }}>
              Every Purpose.
            </em>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-[0.95rem] font-light leading-[1.75] text-white/90 md:mt-7 md:text-[1.05rem]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            CPPly wood solutions for residential homes, commercial spaces, builders, hospitality,
            OEM partners, and institutional projects.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
