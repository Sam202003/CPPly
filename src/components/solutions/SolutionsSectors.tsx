"use client";

import {
  ArrowRight,
  Building2,
  Cog,
  Cross,
  GraduationCap,
  HardHat,
  Home,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";
import type { StaticImageData } from "next/image";
import appHospital from "@/assets/app-hospital.jpg";
import appHotel from "@/assets/app-hotel.jpg";
import appRetail from "@/assets/app-retail.jpg";
import factory from "@/assets/factory.jpg";
import home3 from "@/assets/home3.png";
import home4 from "@/assets/home4.png";
import pro1 from "@/assets/pro1.png";
import pro2 from "@/assets/pro2.png";
import { assetUrl } from "@/lib/utils";

const ink = "#2D1A12";
const muted = "#6F675E";

type Sector = {
  title: string;
  description: string;
  image: StaticImageData;
  icon: typeof Home;
};

const sectors: Sector[] = [
  {
    title: "Residential",
    description:
      "Premium plywood, veneers, and laminates for homes — from modular kitchens and wardrobes to furniture, doors, and wall panels crafted for everyday living.",
    image: pro1,
    icon: Home,
  },
  {
    title: "Commercial",
    description:
      "Durable, design-forward wood products for offices, retail, and commercial interiors that balance performance, aesthetics, and long-term value.",
    image: pro2,
    icon: Building2,
  },
  {
    title: "Builders",
    description:
      "Reliable supply and consistent quality for builders and contractors — supporting large-scale projects with dependable plywood and panel solutions.",
    image: home4,
    icon: HardHat,
  },
  {
    title: "Hospitality",
    description:
      "Elegant finishes and robust materials for hotels, restaurants, and hospitality spaces where appearance and durability matter equally.",
    image: appHotel,
    icon: UtensilsCrossed,
  },
  {
    title: "OEMs",
    description:
      "Partner-grade plywood and engineered wood solutions for OEM manufacturers who need repeatable specs, volume supply, and quality assurance.",
    image: factory,
    icon: Cog,
  },
  {
    title: "Educational Institutions",
    description:
      "Safe, sturdy, and cost-effective wood solutions for schools, colleges, and campuses — furniture, partitions, and interior applications.",
    image: home3,
    icon: GraduationCap,
  },
  {
    title: "Healthcare",
    description:
      "Wood products suited for clinics, hospitals, and healthcare facilities — combining hygiene-conscious finishes with structural reliability.",
    image: appHospital,
    icon: Cross,
  },
  {
    title: "Retail Showrooms",
    description:
      "Show-stopping displays and retail interiors with premium veneers and laminates that help brands create memorable customer experiences.",
    image: appRetail,
    icon: ShoppingBag,
  },
];

export function SolutionsSectors() {
  return (
    <section className="relative bg-[#F7F5F1] py-14 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-14">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {sectors.map((sector, index) => (
            <SectorCard key={sector.title} sector={sector} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SectorCard({ sector, index }: { sector: Sector; index: number }) {
  const Icon = sector.icon;
  const wide = index >= 6;

  return (
    <motion.article
      className={`overflow-hidden rounded-2xl border border-[#E4DDD2] bg-[#FBF8F3] sm:col-span-1 ${
        wide ? "lg:col-span-3" : "lg:col-span-2"
      }`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.3) }}
    >
      <div className="relative">
        <img
          src={assetUrl(sector.image)}
          alt={sector.title}
          className="aspect-[16/10] w-full object-cover"
        />
        <div className="absolute -bottom-5 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#2D1A12] shadow-md">
          <Icon className="h-5 w-5 text-white" strokeWidth={1.5} />
        </div>
      </div>

      <div className="relative px-5 pb-5 pt-8">
        <h3 className="text-[1.15rem] font-bold leading-snug" style={{ color: ink }}>
          {sector.title}
        </h3>
        <p className="mt-2.5 pr-10 text-[0.84rem] font-light leading-relaxed" style={{ color: muted }}>
          {sector.description}
        </p>
        <button
          type="button"
          className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#2D1A12]/35 text-[#2D1A12] transition-colors hover:border-[#2D1A12] hover:bg-[#2D1A12] hover:text-white"
          aria-label={`Explore ${sector.title} solutions`}
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </motion.article>
  );
}
