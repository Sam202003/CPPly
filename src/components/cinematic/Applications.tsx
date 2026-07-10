import { motion } from "motion/react";
import appHome from "@/assets/app-home.jpg";
import appHotel from "@/assets/app-hotel.jpg";
import appOffice from "@/assets/app-office.jpg";
import appHospital from "@/assets/app-hospital.jpg";
import appRetail from "@/assets/app-retail.jpg";
import appMarine from "@/assets/app-marine.jpg";
import { assetUrl } from "@/lib/utils";

const spaces = [
  { src: assetUrl(appHome), title: "Luxury Home", index: "01" },
  { src: assetUrl(appHotel), title: "Hotel", index: "02" },
  { src: assetUrl(appOffice), title: "Corporate Office", index: "03" },
  { src: assetUrl(appHospital), title: "Hospital", index: "04" },
  { src: assetUrl(appRetail), title: "Retail", index: "05" },
  { src: assetUrl(appMarine), title: "Marine", index: "06" },
];

/** Scene 11 — applications, full-screen stacked cards */
export function Applications() {
  return (
    <section id="applications" className="relative bg-charcoal">
      <div className="px-8 pb-8 pt-32 md:px-14">
        <p className="eyebrow text-primary">Chapter 06 — Wherever It Matters</p>
        <h2 className="headline-scene mt-4 text-charcoal-foreground">Built Into Every World.</h2>
      </div>
      {spaces.map((space) => (
        <div key={space.title} className="sticky top-0 h-screen overflow-hidden">
          <img
            src={space.src}
            alt={`CP Ply in a ${space.title.toLowerCase()} setting`}
            width={1600}
            height={1000}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/20" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-8 pb-16 md:px-14">
            <motion.h3
              className="font-display text-4xl font-light text-charcoal-foreground md:text-6xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {space.title}
            </motion.h3>
            <span className="font-display text-sm tracking-[0.3em] text-charcoal-foreground/50">
              {space.index} / 06
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
