import { motion } from "motion/react";
import { useRef } from "react";
import productPlatinum from "@/assets/product-platinum.jpg";
import productMarine from "@/assets/product-marine.jpg";
import productFlexi from "@/assets/product-flexi.jpg";
import { assetUrl } from "@/lib/utils";

const products = [
  {
    src: assetUrl(productPlatinum),
    name: "CP Platinum 710",
    specs: ["BWP Marine Grade", "19 mm", "100% Hardwood Core"],
  },
  {
    src: assetUrl(productMarine),
    name: "CP Marine Elite",
    specs: ["IS 710", "12 – 25 mm", "WBRT Treated"],
  },
  {
    src: assetUrl(productFlexi),
    name: "CP Flexi Form",
    specs: ["Bendable Core", "6 – 8 mm", "Zero Core Gaps"],
  },
];

/** Scene 12 — products, luxury horizontal carousel */
export function Products() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: dir * trackRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section id="products" className="bg-background py-32 md:py-44">
      <div className="mx-auto max-w-6xl px-8 md:px-14">
        <div className="flex items-end justify-between">
          <div>
            <motion.p
              className="eyebrow text-primary"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              Chapter 07 — The Collection
            </motion.p>
            <motion.h2
              className="headline-scene mt-4 text-foreground"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Beauty Starts Inside.
            </motion.h2>
          </div>
          <div className="hidden gap-3 md:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                aria-label={dir === -1 ? "Previous product" : "Next product"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {dir === -1 ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-8 overflow-x-auto px-8 md:px-14"
      >
        {products.map((p, i) => (
          <motion.article
            key={p.name}
            className="w-[85vw] shrink-0 snap-start md:w-[52vw] lg:w-[44vw]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="overflow-hidden rounded-lg bg-secondary">
              <img
                src={p.src}
                alt={`${p.name} plywood sheet`}
                width={1200}
                height={900}
                loading="lazy"
                className="h-[46vh] w-full object-cover transition-transform duration-700 hover:scale-[1.03] md:h-[56vh]"
              />
            </div>
            <div className="mt-6 flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-light text-foreground">{p.name}</h3>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {p.specs.map((s) => (
                <span
                  key={s}
                  className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
