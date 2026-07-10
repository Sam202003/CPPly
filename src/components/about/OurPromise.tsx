"use client";

import { ArrowRight, Cog, Hand, ShieldCheck, Smile } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import aboutPromiseBg from "@/assets/aboutus5.png";
import { assetUrl } from "@/lib/utils";

const green = "#4A7754";
const gold = "#C5A073";

const promises = [
  {
    icon: Hand,
    label: "Premium Raw Materials",
  },
  {
    icon: Cog,
    label: "Advanced Technology",
  },
  {
    icon: ShieldCheck,
    label: "Strict Quality Checks",
  },
  {
    icon: Smile,
    label: "Customer Satisfaction",
  },
] as const;

export function OurPromise() {
  return (
    <section className="relative overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${assetUrl(aboutPromiseBg)})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/30"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 py-16 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-14 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
            style={{ color: green }}
          >
            Our Promise
          </p>

          <h2 className="mt-5 font-[family-name:var(--font-about-serif)] text-[clamp(2.1rem,4vw,3.4rem)] font-medium leading-[1.15] tracking-[-0.02em] text-white">
            Built with{" "}
            <em className="font-semibold italic" style={{ color: gold }}>
              Honesty.
            </em>
            <br />
            Delivered with{" "}
            <em className="font-semibold italic" style={{ color: gold }}>
              Care.
            </em>
          </h2>

          <p className="mt-6 max-w-md text-[0.95rem] font-light leading-[1.75] text-white/85 md:text-[1.02rem]">
            At CP Ply, quality is not just a process — it&apos;s our promise. We believe every log
            has a story, and it is our responsibility to transform it into products that stand the
            test of time.
          </p>

          <Link
            href="/products"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#E8E2D8] px-6 py-3 text-[0.82rem] font-semibold tracking-wide text-[#2C2A27] transition-colors hover:bg-white"
          >
            Explore Our Products
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {promises.map((item, index) => {
            const Icon = item.icon;
            const isRight = index % 2 === 1;
            const isBottom = index >= 2;

            return (
              <div
                key={item.label}
                className={[
                  "flex items-center gap-3.5 py-6 sm:px-5 sm:py-8",
                  isRight ? "sm:border-l sm:border-white/20" : "",
                  isBottom ? "sm:border-t sm:border-white/20" : "",
                  !isBottom ? "border-b border-white/15 sm:border-b-0" : "",
                ].join(" ")}
              >
                <Icon className="h-7 w-7 shrink-0" style={{ color: gold }} strokeWidth={1.35} />
                <p className="text-[0.92rem] font-medium leading-snug text-white md:text-[0.98rem]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
