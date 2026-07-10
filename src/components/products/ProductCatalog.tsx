"use client";

import {
  ArrowRight,
  Award,
  DoorClosed,
  Factory,
  Grid2x2,
  Infinity as InfinityIcon,
  Layers,
  Leaf,
  Search,
  ShieldCheck,
  Ship,
  Square,
} from "lucide-react";
import { motion } from "motion/react";
import type { StaticImageData } from "next/image";
import { useDeferredValue, useMemo, useState } from "react";
import aboutus1 from "@/assets/aboutus1.png";
import brownPlywood from "@/assets/brownplywood.png";
import fireCpply from "@/assets/fire-cpply.jpg";
import layersPly from "@/assets/layersply.png";
import plywoodExploded from "@/assets/plywood-exploded.jpg";
import plywoodLayers from "@/assets/plywoodpanellayers.png";
import productMarine from "@/assets/product-marine.jpg";
import productPlatinum from "@/assets/product-platinum.jpg";
import { assetUrl, cn } from "@/lib/utils";

const ink = "#2D1A12";
const copper = "#9E7A52";

const categories = [
  "All Products",
  "Plywood",
  "Blockboard",
  "Flush Doors",
  "Decorative Veneers",
  "Specialty Products",
] as const;

type Category = (typeof categories)[number];

type Product = {
  id: string;
  name: string;
  description: string;
  category: Exclude<Category, "All Products">;
  image: StaticImageData;
  icon: typeof Layers;
};

const products: Product[] = [
  {
    id: "plywood",
    name: "Plywood",
    description: "Strong, durable, and versatile plywood for all your interior and exterior needs.",
    category: "Plywood",
    image: plywoodLayers,
    icon: Layers,
  },
  {
    id: "blockboard",
    name: "Blockboard",
    description: "Engineered for stability and strength. Ideal for furniture and structural applications.",
    category: "Blockboard",
    image: plywoodExploded,
    icon: Grid2x2,
  },
  {
    id: "flush-doors",
    name: "Flush Doors",
    description: "Elegant & sturdy flush doors that add style and strength to your spaces.",
    category: "Flush Doors",
    image: productPlatinum,
    icon: DoorClosed,
  },
  {
    id: "decorative-veneers",
    name: "Decorative Veneers",
    description: "Exotic patterns and textures to bring your design ideas to life.",
    category: "Decorative Veneers",
    image: aboutus1,
    icon: Leaf,
  },
  {
    id: "bwr-plywood",
    name: "BWR Plywood",
    description: "Boiling Water Resistant plywood for areas exposed to high moisture.",
    category: "Plywood",
    image: fireCpply,
    icon: ShieldCheck,
  },
  {
    id: "marine-plywood",
    name: "Marine Plywood",
    description: "Premium quality plywood built to withstand harsh marine conditions.",
    category: "Plywood",
    image: productMarine,
    icon: Ship,
  },
  {
    id: "film-faced",
    name: "Film Faced Plywood",
    description: "High strength with smooth finish. Ideal for concrete shuttering.",
    category: "Specialty Products",
    image: brownPlywood,
    icon: Square,
  },
  {
    id: "door-skins",
    name: "Designer Door Skins & Wardrobe Skins",
    description: "Stylish and innovative skins for modern doors and wardrobes.",
    category: "Specialty Products",
    image: layersPly,
    icon: DoorClosed,
  },
];

const whyChoose = [
  { icon: Award, label: "37+ Years of Experience" },
  { icon: Factory, label: "India's First Fully Automatic Plant" },
  { icon: ShieldCheck, label: "100% Quality Assured" },
  { icon: Leaf, label: "Sustainable & Eco-Friendly" },
  { icon: InfinityIcon, label: "Trusted by Thousands" },
] as const;

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<Category>("All Products");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, deferredQuery]);

  return (
    <section className="relative bg-[#FDFBF7] py-14 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
            {categories.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[0.78rem] font-semibold tracking-wide transition-colors",
                    active
                      ? "border-[#2D1A12] bg-[#2D1A12] text-white"
                      : "border-[#D9D0C4] bg-[#F7F3EC] text-[#2D1A12] hover:border-[#2D1A12]/40",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <label className="relative block w-full max-w-xs shrink-0 self-end lg:self-auto">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border border-[#D9D0C4] bg-white py-2.5 pl-4 pr-11 text-[0.85rem] text-[#2D1A12] outline-none placeholder:text-[#9A9186] focus:border-[#9E7A52]"
            />
            <Search
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8176]"
              strokeWidth={1.75}
            />
          </label>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center text-[0.95rem] text-[#7A746A]">
            No products match your search.
          </p>
        ) : null}

        <WhyChoose />
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const Icon = product.icon;

  return (
    <motion.article
      className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_-24px_rgba(45,26,18,0.35)]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.3) }}
    >
      <div className="relative">
        <img
          src={assetUrl(product.image)}
          alt={product.name}
          className="aspect-[5/4] w-full object-cover"
        />
        <div className="absolute -bottom-5 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#C9B59A] bg-white shadow-sm">
          <Icon className="h-4 w-4" style={{ color: copper }} strokeWidth={1.5} />
        </div>
      </div>

      <div className="px-5 pb-5 pt-8">
        <h3 className="text-[1.05rem] font-bold leading-snug" style={{ color: ink }}>
          {product.name}
        </h3>
        <p className="mt-2 text-[0.82rem] font-light leading-relaxed text-[#6F675E]">
          {product.description}
        </p>
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold transition-colors hover:text-[#9E7A52]"
          style={{ color: ink }}
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>
    </motion.article>
  );
}

function WhyChoose() {
  return (
    <motion.div
      className="mt-14 rounded-[1.5rem] bg-[#F3EEE6] px-6 py-10 md:mt-16 md:px-10 md:py-12 lg:rounded-[1.75rem] lg:px-14"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <p
        className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.28em]"
        style={{ color: ink }}
      >
        Why Choose CP Ply
      </p>
      <h2
        className="mt-3 text-center font-[family-name:var(--font-products-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-tight"
        style={{ color: ink }}
      >
        Driven by{" "}
        <em className="font-semibold italic" style={{ color: copper }}>
          Quality
        </em>
        . Defined by{" "}
        <em className="font-semibold italic" style={{ color: copper }}>
          Trust
        </em>
        .
      </h2>

      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {whyChoose.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex flex-col items-center text-center">
              <Icon className="h-8 w-8" style={{ color: copper }} strokeWidth={1.35} />
              <p
                className="mt-3 max-w-[9rem] text-[0.78rem] font-semibold leading-snug"
                style={{ color: ink }}
              >
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
