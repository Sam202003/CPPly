"use client";

import { motion } from "motion/react";
import type { StaticImageData } from "next/image";
import aboutFacility from "@/assets/aboutus2.png";
import aboutWood from "@/assets/aboutus5.png";
import factory from "@/assets/factory.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import interiorWardrobe from "@/assets/interior-wardrobe.jpg";
import layersPly from "@/assets/layersply.png";
import pandaSuit from "@/assets/panda-suit.jpg";
import plywoodLayers from "@/assets/plywoodpanellayers.png";
import pressure from "@/assets/pressure.jpg";
import productPlatinum from "@/assets/product-platinum.jpg";
import woodBarkLogo from "@/assets/woodbarklogo.png";
import { assetUrl, cn } from "@/lib/utils";

const green = "#2F6B3A";
const copper = "#8B6B45";
const ink = "#1C1A17";
const beige = "#C9B59A";
const darkBadge = "#2A2724";

type Milestone = {
  year: string;
  text: string;
  image: StaticImageData;
  badge: "beige" | "dark" | "green";
  highlight?: boolean;
};

const bottomRow: Milestone[] = [
  {
    year: "1987",
    text: "The firm took its first steps into plywood trading.",
    image: factory,
    badge: "beige",
  },
  {
    year: "1996",
    text: "The firm began importing fancy plywood and decorative veneers mainly from Europe, Malaysia, Thailand, and China.",
    image: plywoodLayers,
    badge: "beige",
  },
  {
    year: "1998",
    text: "The firm started its own manufacturing plant under the name of Pragati Wood Products.",
    image: pressure,
    badge: "beige",
  },
  {
    year: "2003",
    text: "The firm received ISO 9001:2000 certification and ISI certification for its whole range of products.",
    image: woodBarkLogo,
    badge: "beige",
  },
  {
    year: "2004",
    text: "The firm started producing exclusive designer door skins.",
    image: productPlatinum,
    badge: "beige",
  },
  {
    year: "2007",
    text: "Launched the unique and innovative CP Duarte collection, consisting of designer door skins and wardrobe skins.",
    image: interiorWardrobe,
    badge: "beige",
  },
];

/** Displayed left → right as 2026 … 2009 (chronological right → left) */
const topRow: Milestone[] = [
  {
    year: "2026",
    text: "Launch of CP Ply. Growing with a strong foundation.",
    image: pandaSuit,
    badge: "green",
    highlight: true,
  },
  {
    year: "2022",
    text: "Set up a complete manufacturing process from wooden logs to veneer using SAV Mill Machine, Log Batons Tanks, and Slicer Machines.",
    image: aboutFacility,
    badge: "dark",
  },
  {
    year: "2014",
    text: "Started producing textured engraved veneers, focusing on continuous product development and differentiation.",
    image: woodBarkLogo,
    badge: "dark",
  },
  {
    year: "2012",
    text: "Set up fumigating chamber and joined the league of veneer, exotic and mix-match veneer producers.",
    image: interiorLiving,
    badge: "dark",
  },
  {
    year: "2011",
    text: "The firm adopted revolutionary steps in the Indian veneer industry by introducing laser technology for the first time.",
    image: layersPly,
    badge: "dark",
  },
  {
    year: "2009",
    text: "Launch of the 3D Series.",
    image: aboutWood,
    badge: "dark",
  },
];

const allChronological = [...bottomRow, ...[...topRow].reverse()];

export function OurJourney() {
  return (
    <section className="relative overflow-hidden bg-[#F7F5F1] py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-14">
        <motion.div
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <div className="mb-4 inline-flex flex-col">
              <p
                className="text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
                style={{ color: green }}
              >
                Our Journey
              </p>
              <span className="mt-2.5 block h-px w-full" style={{ backgroundColor: green }} aria-hidden />
            </div>
            <h2
              className="max-w-xl font-[family-name:var(--font-about-serif)] text-[clamp(1.9rem,3.5vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]"
              style={{ color: ink }}
            >
              Every Milestone Tells Our{" "}
              <em className="font-semibold italic" style={{ color: copper }}>
                Story
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-[0.92rem] font-light leading-relaxed text-[#6A645C] lg:pb-1 lg:text-right">
            From trading to innovation, from importing to manufacturing — every step has shaped
            who we are today.
          </p>
        </motion.div>

        {/* Desktop serpentine */}
        <div className="relative mt-14 hidden lg:block">
          <div className="relative">
            <div
              className="pointer-events-none absolute left-[8%] right-[8%] top-[2.35rem] z-0 border-t border-dashed border-[#C5BDB2] xl:top-[2.6rem]"
              aria-hidden
            />
            <div className="relative z-10 grid grid-cols-6 gap-x-4 xl:gap-x-6">
              {topRow.map((m, i) => (
                <MilestoneCard key={m.year} milestone={m} delay={0.05 * i} />
              ))}
            </div>
          </div>

          {/* Right curve from bottom row up to top row */}
          <div className="relative h-14 xl:h-16" aria-hidden>
            <svg
              className="absolute -right-[1%] -top-[2.35rem] h-[calc(100%+4.7rem)] w-[10%] overflow-visible xl:-top-[2.6rem] xl:h-[calc(100%+5.2rem)]"
              viewBox="0 0 50 120"
              preserveAspectRatio="none"
            >
              <path
                d="M0 120 C32 120 46 85 46 60 C46 35 32 0 0 0"
                fill="none"
                stroke="#C5BDB2"
                strokeWidth="1.5"
                strokeDasharray="5 6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute left-[8%] right-[8%] top-[2.35rem] z-0 border-t border-dashed border-[#C5BDB2] xl:top-[2.6rem]"
              aria-hidden
            />
            <div className="relative z-10 grid grid-cols-6 gap-x-4 xl:gap-x-6">
              {bottomRow.map((m, i) => (
                <MilestoneCard key={m.year} milestone={m} delay={0.05 * i} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile / tablet vertical */}
        <div className="relative mt-12 lg:hidden">
          <div
            className="absolute bottom-4 left-[1.35rem] top-4 w-px border-l border-dashed border-[#C5BDB2]"
            aria-hidden
          />
          <div className="space-y-8">
            {allChronological.map((m, i) => (
              <motion.div
                key={m.year}
                className="relative flex gap-4 pl-1"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.3) }}
              >
                <div className="relative z-10 shrink-0">
                  <MilestoneImage milestone={m} size="sm" />
                </div>
                <div className="min-w-0 pt-1">
                  <YearBadge year={m.year} badge={m.badge} />
                  <p className="mt-2 text-[0.82rem] font-light leading-relaxed text-[#5C574F]">
                    {m.highlight ? (
                      <>
                        <span className="font-semibold text-[#2C2A27]">Launch of CP Ply.</span>{" "}
                        Growing with a strong foundation.
                      </>
                    ) : (
                      m.text
                    )}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MilestoneCard({
  milestone,
  delay = 0,
}: {
  milestone: Milestone;
  delay?: number;
}) {
  return (
    <motion.div
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <MilestoneImage milestone={milestone} />
      <div className="mt-3">
        <YearBadge year={milestone.year} badge={milestone.badge} />
      </div>
      <p className="mt-3 max-w-[9.5rem] text-[0.7rem] font-light leading-snug text-[#5C574F] xl:max-w-[10.5rem] xl:text-[0.74rem]">
        {milestone.highlight ? (
          <>
            <span className="font-semibold text-[#2C2A27]">Launch of CP Ply.</span>
            <br />
            Growing with a strong foundation.
          </>
        ) : (
          milestone.text
        )}
      </p>
    </motion.div>
  );
}

function MilestoneImage({
  milestone,
  size = "md",
}: {
  milestone: Milestone;
  size?: "sm" | "md";
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-full bg-[#E8E2D8] shadow-[0_8px_24px_-12px_rgba(28,26,23,0.35)]",
        size === "sm" ? "h-14 w-14" : "h-[4.75rem] w-[4.75rem] xl:h-[5.25rem] xl:w-[5.25rem]",
        milestone.highlight && "ring-[2.5px] ring-[#2F6B3A] ring-offset-2 ring-offset-[#F7F5F1]",
      )}
    >
      <img
        src={assetUrl(milestone.image)}
        alt=""
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function YearBadge({
  year,
  badge,
}: {
  year: string;
  badge: Milestone["badge"];
}) {
  const styles =
    badge === "green"
      ? { backgroundColor: green, color: "#fff" }
      : badge === "dark"
        ? { backgroundColor: darkBadge, color: "#fff" }
        : { backgroundColor: beige, color: ink };

  return (
    <span
      className="inline-flex items-center justify-center rounded-md px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide"
      style={styles}
    >
      {year}
    </span>
  );
}
