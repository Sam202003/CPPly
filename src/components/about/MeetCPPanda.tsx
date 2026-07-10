"use client";

import { Heart, Leaf, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import aboutPanda from "@/assets/aboutus3.png";
import { assetUrl } from "@/lib/utils";

const green = "#6B705C";
const maroon = "#5D3A3A";
const copper = "#7A5C3E";
const ink = "#2C2A27";

const traits = [
  {
    icon: Leaf,
    title: "Calm Outside",
    text: "Soft, friendly and reliable",
  },
  {
    icon: ShieldCheck,
    title: "Strong Inside",
    text: "Naturally powerful and resilient",
  },
  {
    icon: Heart,
    title: "Trusted Always",
    text: "A symbol of honesty & care",
  },
] as const;

export function MeetCPPanda() {
  return (
    <section className="relative overflow-hidden bg-[#F2EFEA]">
      <div
        className="absolute inset-0 bg-no-repeat [background-size:auto_100%] [background-position:left_center] max-md:[background-size:cover] max-md:[background-position:15%_center]"
        style={{ backgroundImage: `url(${assetUrl(aboutPanda)})` }}
        role="img"
        aria-label="CP Panda — the face of CP Ply"
      />

      {/* Soft veil so copy stays readable without hiding the panda */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#F2EFEA] via-[#F2EFEA]/80 to-transparent md:bg-none lg:bg-gradient-to-l lg:from-[#F2EFEA]/40 lg:via-transparent lg:to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[36rem] w-full max-w-[1400px] items-end px-6 pb-14 pt-48 md:min-h-[40rem] md:items-center md:px-12 md:py-20 lg:min-h-[44rem] lg:justify-end lg:px-16 lg:py-24 xl:px-20">
        <motion.div
          className="w-full max-w-xl md:ml-auto md:max-w-lg lg:max-w-[34rem]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 inline-flex flex-col">
            <p
              className="text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
              style={{ color: green }}
            >
              Our Mascot
            </p>
            <span className="mt-2.5 block h-px w-full" style={{ backgroundColor: green }} aria-hidden />
          </div>

          <h2
            className="font-[family-name:var(--font-about-serif)] text-[clamp(2.1rem,3.8vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.02em]"
            style={{ color: ink }}
          >
            Meet{" "}
            <span className="font-semibold italic" style={{ color: maroon }}>
              CP Panda
            </span>
          </h2>

          <p className="mt-5 max-w-md text-[0.95rem] font-light leading-[1.75] text-[#5C574F] md:text-[1.02rem]">
            The face of CP Ply — calm, dependable, and incredibly strong from within. Just like
            our plywood.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0">
            {traits.map((trait, index) => {
              const Icon = trait.icon;
              return (
                <div
                  key={trait.title}
                  className={`flex flex-col items-start sm:items-center sm:px-3 sm:text-center lg:px-4 ${
                    index > 0 ? "sm:border-l sm:border-[#DDD8CF]" : ""
                  }`}
                >
                  <Icon className="h-7 w-7" style={{ color: copper }} strokeWidth={1.4} />
                  <p className="mt-3 text-[0.88rem] font-semibold" style={{ color: ink }}>
                    {trait.title}
                  </p>
                  <p className="mt-1.5 max-w-[10rem] text-[0.78rem] font-light leading-snug text-[#7A746A]">
                    {trait.text}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-10 font-[family-name:var(--font-about-script)] text-[clamp(1.85rem,3.2vw,2.65rem)] leading-none text-[#3A3733]">
            &ldquo;Calm Outside. Strong Inside.&rdquo;
          </p>

          <p className="mt-4 text-[0.9rem] font-light text-[#5C574F] md:text-[0.95rem]">
            That is the spirit of both the Panda and CP Ply.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
