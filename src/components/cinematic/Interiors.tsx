import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import interiorKitchen from "@/assets/interior-kitchen.jpg";
import interiorWardrobe from "@/assets/interior-wardrobe.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import plywoodExploded from "@/assets/plywood-exploded.jpg";
import { assetUrl } from "@/lib/utils";

/** Scene 2 — camera moves through the villa */
export function Interiors() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const o1 = useTransform(scrollYProgress, [0, 0.26, 0.36], [1, 1, 0]);
  const o2 = useTransform(scrollYProgress, [0.3, 0.4, 0.58, 0.68], [0, 1, 1, 0]);
  const o3 = useTransform(scrollYProgress, [0.62, 0.72, 1], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  return (
    <section id="story" ref={ref} className="relative h-[320vh] bg-background">
      <div className="sticky top-0 h-screen overflow-hidden">
        {[
          { src: assetUrl(interiorKitchen), opacity: o1, alt: "Luxury kitchen with warm walnut cabinetry" },
          { src: assetUrl(interiorWardrobe), opacity: o2, alt: "Floor to ceiling oak wardrobes" },
          { src: assetUrl(interiorLiving), opacity: o3, alt: "Minimal living room with wood slat wall" },
        ].map((img) => (
          <motion.div key={img.alt} style={{ opacity: img.opacity }} className="absolute inset-0">
            <motion.img
              src={img.src}
              alt={img.alt}
              width={1600}
              height={1000}
              loading="lazy"
              style={{ scale }}
              className="h-full w-full object-cover"
            />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end pb-24">
          <div className="px-8 md:px-14">
            <motion.p
              className="eyebrow text-primary-foreground/70"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            >
              Chapter 01 — The Home
            </motion.p>
            <motion.h2
              className="headline-scene mt-4 max-w-3xl text-primary-foreground"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Every Beautiful Space Begins With One Invisible Decision.
            </motion.h2>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Scene 3 — walls dissolve, the structure becomes transparent */
export function Dissolve() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const roomOpacity = useTransform(scrollYProgress, [0, 0.35, 0.5], [1, 1, 0]);
  const roomBlur = useTransform(scrollYProgress, [0.2, 0.5], ["blur(0px)", "blur(18px)"]);
  const coreOpacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1]);
  const coreScale = useTransform(scrollYProgress, [0.35, 1], [1.2, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.55, 0.75], [50, 0]);

  return (
    <section id="dissolve" ref={ref} className="relative h-[260vh] bg-charcoal">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ opacity: coreOpacity }} className="absolute inset-0">
          <motion.img
            src={assetUrl(plywoodExploded)}
            alt="Plywood layers revealed inside the wall"
            width={1600}
            height={1000}
            loading="lazy"
            style={{ scale: coreScale }}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <motion.div style={{ opacity: roomOpacity, filter: roomBlur }} className="absolute inset-0">
          <img
            src={assetUrl(interiorLiving)}
            alt="Living room before the walls dissolve"
            width={1600}
            height={1000}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="absolute inset-0 flex items-center"
        >
          <div className="px-8 md:px-14">
            <p className="eyebrow text-primary">Chapter 02 — Inside the Wall</p>
            <h2 className="headline-scene mt-4 text-charcoal-foreground">
              Beauty Is Visible.
              <br />
              Strength Is Engineered.
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
