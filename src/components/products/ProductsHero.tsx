"use client";

import { Cog, Headphones, Layers, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import productsHeroBg from "@/assets/product1.png";
import { assetUrl } from "@/lib/utils";

const gold = "#C5A073";

const highlights = [
  { icon: Layers, label: "Premium Raw Materials" },
  { icon: Cog, label: "Advanced Technology" },
  { icon: ShieldCheck, label: "Strict Quality Checks" },
  { icon: Headphones, label: "Customer Satisfaction" },
] as const;

export function ProductsHero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-[position:center_right]"
        style={{ backgroundImage: `url(${assetUrl(productsHeroBg)})` }}
        aria-hidden
      />

      <div className="relative z-10 flex min-h-svh items-center px-6 pb-16 pt-28 md:px-12 lg:px-16 xl:px-24">
        <div className="w-full max-w-3xl">
          <motion.div
            className="mb-6 inline-flex flex-col"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="mb-2.5 block h-px w-10" style={{ backgroundColor: gold }} aria-hidden />
            <p
              className="text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
              style={{ color: gold }}
            >
              Our Products
            </p>
          </motion.div>

          <motion.h1
            className="font-[family-name:var(--font-products-serif)] text-[clamp(2.35rem,5.2vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-white"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Crafted to{" "}
            <em className="font-semibold italic" style={{ color: gold }}>
              Perform.
            </em>
            <br />
            Built to{" "}
            <em className="font-semibold italic" style={{ color: gold }}>
              Inspire.
            </em>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-[0.95rem] font-light leading-[1.75] text-white/90 md:mt-7 md:text-[1.05rem]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            At CP Ply, every product is a perfect blend of strength, durability, and elegance.
            Explore our wide range of plywood and panel solutions.
          </motion.p>

          <motion.div
            className="mt-10 grid grid-cols-2 gap-y-6 sm:flex sm:flex-wrap sm:items-start md:mt-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex flex-col items-start sm:min-w-[9.5rem] sm:px-5 ${
                    index > 0 ? "sm:border-l sm:border-white/25" : "sm:pl-0"
                  }`}
                >
                  <Icon className="h-7 w-7" style={{ color: gold }} strokeWidth={1.35} />
                  <p className="mt-3 max-w-[8.5rem] text-[0.78rem] font-medium leading-snug text-white md:text-[0.82rem]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
