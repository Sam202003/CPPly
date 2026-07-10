"use client";

import { Award, Factory, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import type { CSSProperties } from "react";
import aboutFacility from "@/assets/aboutus2.png";
import { assetUrl } from "@/lib/utils";

const green = "#2F6B3A";
const copper = "#7A5C3E";
const ink = "#1C1A17";

const features = [
  {
    label: "100% 8x4 Core & Panel",
    icon: TreeRingsIcon,
  },
  {
    label: "No Core Gaps",
    icon: ShieldCheck,
  },
  {
    label: "Fully Automatic Plant",
    icon: Factory,
  },
  {
    label: "ISO 9001:2000 Certified",
    icon: Award,
  },
] as const;

const stats = [
  { value: "37+", label: "Years of Experience" },
  { value: "1st", label: "Fully Automatic Plant in India" },
  { value: "100%", label: "Quality Assured" },
  { value: "∞", label: "Trust Built" },
] as const;

function TreeRingsIcon({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
    >
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="12" />
      <circle cx="24" cy="24" r="7" />
      <circle cx="24" cy="24" r="2.5" />
      <path d="M24 7c4 5 5 10 0 17M24 7c-4 5-5 10 0 17" strokeLinecap="round" />
    </svg>
  );
}

export function WhoWeAre() {
  return (
    <section className="relative bg-[#F7F5F1] py-16 md:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-14 xl:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5">
            <span className="mb-2.5 block h-px w-10" style={{ backgroundColor: green }} aria-hidden />
            <p
              className="text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
              style={{ color: green }}
            >
              Who We Are?
            </p>
          </div>

          <h2
            className="max-w-xl text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.18] tracking-[-0.02em]"
            style={{ color: ink }}
          >
            Crafted with{" "}
            <em
              className="font-[family-name:var(--font-about-serif)] font-medium italic"
              style={{ color: copper }}
            >
              Precision
            </em>
            .
            <br />
            Driven by{" "}
            <em
              className="font-[family-name:var(--font-about-serif)] font-medium italic"
              style={{ color: copper }}
            >
              Innovation
            </em>
            .
          </h2>

          <div className="mt-6 max-w-lg space-y-4 text-[0.95rem] font-light leading-[1.75] text-[#5C574F] md:text-[1rem]">
            <p>
              CP Ply is manufactured in India&apos;s first fully automatic plywood plant using
              100% 8x4 feet core and panel, ensuring superior strength with no core gaps.
            </p>
            <p>
              From importing decorative veneers to building our own manufacturing plant, our
              journey reflects our passion for wood and our commitment to excellence.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 sm:gap-x-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.label} className="flex flex-col items-center text-center">
                  <Icon className="h-9 w-9" style={{ color: copper }} strokeWidth={1.35} />
                  <p
                    className="mt-3 max-w-[7.5rem] text-[0.68rem] font-semibold leading-snug tracking-wide"
                    style={{ color: ink }}
                  >
                    {feature.label}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="relative pb-10 md:pb-12"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="overflow-hidden rounded-[1.35rem] md:rounded-[1.75rem]">
            <img
              src={assetUrl(aboutFacility)}
              alt="CP Ply manufacturing facility with timber yard"
              className="aspect-[4/3] w-full object-cover object-center lg:aspect-[5/4]"
            />
          </div>

          <div className="absolute inset-x-3 bottom-0 z-10 sm:inset-x-5 md:inset-x-7">
            <div className="rounded-2xl bg-white px-2 py-4 shadow-[0_18px_50px_-20px_rgba(28,26,23,0.35)] sm:px-4 sm:py-5 md:rounded-[1.15rem] md:px-2 md:py-5">
              <div className="grid grid-cols-4">
                {stats.map((stat, index) => (
                  <StatCell
                    key={stat.label}
                    value={stat.value}
                    label={stat.label}
                    showDivider={index > 0}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCell({
  value,
  label,
  showDivider,
}: {
  value: string;
  label: string;
  showDivider: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center px-1.5 text-center sm:px-2.5 md:px-3 ${
        showDivider ? "border-l border-[#E4DFD6]" : ""
      }`}
    >
      <p
        className="text-[1.2rem] font-bold leading-none tracking-tight sm:text-[1.45rem] md:text-[1.65rem]"
        style={{ color: ink }}
      >
        {value}
      </p>
      <p className="mt-1.5 max-w-[7rem] text-[0.55rem] font-medium leading-snug text-[#8A847A] sm:mt-2 sm:text-[0.62rem] md:text-[0.66rem]">
        {label}
      </p>
    </div>
  );
}
