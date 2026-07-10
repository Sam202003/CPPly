"use client";

import { motion } from "motion/react";
import aboutBg from "@/assets/aboutus1.png";
import { assetUrl } from "@/lib/utils";

const green = "#4A7754";
const gold = "#C5A073";

export function AboutHero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat [background-position:72%_center] md:[background-position:center_right]"
        style={{ backgroundImage: `url(${assetUrl(aboutBg)})` }}
        aria-hidden
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/35 md:via-black/80 md:to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-svh items-center px-6 py-24 md:px-12 lg:px-16 xl:px-24">
        <div className="max-w-xl lg:max-w-[34rem]">
          <motion.div
            className="mb-5 flex items-center gap-3 md:mb-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] md:text-[0.72rem]"
              style={{ color: green }}
            >
              About
            </span>
            <span className="relative inline-flex flex-col items-stretch">
              <span className="mb-1.5 block h-px w-full" style={{ backgroundColor: green }} aria-hidden />
              <span
                className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] md:text-[0.72rem]"
                style={{ color: green }}
              >
                CP Ply
              </span>
              <span className="mt-1.5 block h-px w-full" style={{ backgroundColor: green }} aria-hidden />
            </span>
          </motion.div>

          <motion.h1
            className="font-[family-name:var(--font-about-serif)] text-[clamp(2.15rem,5vw,4.15rem)] font-medium leading-[1.1] tracking-[-0.02em]"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-white">Decades of Trust.</span>
            <span className="mt-0.5 block" style={{ color: gold }}>
              Engineered to Last.
            </span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-md text-[0.9rem] font-light leading-[1.7] text-white/90 md:mt-7 md:text-[1.02rem] md:leading-[1.75]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            From humble beginnings in 1987 to India&apos;s first fully automatic plywood
            plant — our journey is built on quality, innovation, and dedicated service.
          </motion.p>

          <motion.p
            className="mt-7 font-[family-name:var(--font-about-script)] text-[clamp(1.7rem,3vw,2.5rem)] leading-none text-white md:mt-10"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="relative inline-block pb-1">
              Honestly
              <span
                className="absolute bottom-0 left-0 right-[6%] h-px bg-white/90"
                aria-hidden
              />
            </span>{" "}
            Built Ply.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
