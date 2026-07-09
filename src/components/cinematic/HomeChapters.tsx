import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import home1 from "@/assets/home1.png";
import home2 from "@/assets/home2.png";
import home3 from "@/assets/home3.png";
import home4 from "@/assets/home4.png";
import layersPly from "@/assets/layersply.png";
import { cn } from "@/lib/utils";

type Hotspot = {
  label: string;
  top: string;
  anchorRight: string;
};

type Chapter = {
  id: string;
  navLabel: string;
  chapter: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  hotspots?: Hotspot[];
  wireframe?: { top: string; left: string; width: string; height: string };
  layers?: { labels: string[] };
};

const chapters: Chapter[] = [
  {
    id: "01",
    navLabel: "Kitchen",
    chapter: "Chapter 01",
    title: "Every Great Kitchen Starts Beneath The Surface.",
    body: "Beautiful kitchens don't begin with marble. They begin with what lies beneath every surface.",
    image: home1,
    alt: "Luxury modern kitchen with marble island and warm wood cabinetry",
    wireframe: { top: "52%", left: "34%", width: "28%", height: "28%" },
    hotspots: [
      { label: "Premium Finish", top: "24%", anchorRight: "18%" },
      { label: "100% 8x4 Ft Core", top: "42%", anchorRight: "16%" },
      { label: "Strong Foundation", top: "62%", anchorRight: "14%" },
    ],
  },
  {
    id: "02",
    navLabel: "Living",
    chapter: "Chapter 02",
    title: "Beautiful Moments Need Invisible Strength.",
    body: "A space becomes a home when every layer is built to support memories that last.",
    image: home2,
    alt: "Luxury living room with wood shelving and warm ambient lighting",
    wireframe: { top: "18%", left: "48%", width: "22%", height: "52%" },
    hotspots: [
      { label: "Exquisite Finish", top: "28%", anchorRight: "20%" },
      { label: "Consistent Quality", top: "46%", anchorRight: "18%" },
      { label: "Lasting Durability", top: "64%", anchorRight: "16%" },
    ],
  },
  {
    id: "03",
    navLabel: "Wardrobe",
    chapter: "Chapter 03",
    title: "Luxury That Lasts Every Season.",
    body: "Behind every elegant design is precision, durability and the finest quality you can trust.",
    image: home3,
    alt: "Luxury walk-in wardrobe with warm integrated lighting",
    layers: {
      labels: ["Superior Strength", "No Core Gaps", "100% 8x4 Ft Panels"],
    },
  },
  {
    id: "04",
    navLabel: "Bedroom",
    chapter: "Chapter 04",
    title: "Where Comfort Meets Engineering.",
    body: "True comfort is not just felt, it is engineered to stay beautiful for years.",
    image: home4,
    alt: "Luxury bedroom with wood slat wall and warm lighting",
    wireframe: { top: "22%", left: "42%", width: "30%", height: "38%" },
    hotspots: [
      { label: "Refined Finish", top: "30%", anchorRight: "18%" },
      { label: "Engineered for Stability", top: "48%", anchorRight: "12%" },
      { label: "Built for Generations", top: "66%", anchorRight: "14%" },
    ],
  },
];

function ChapterNav({ activeIndex }: { activeIndex: number }) {
  return (
    <nav
      className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 lg:left-8 lg:block xl:left-12"
      aria-label="Home chapters"
    >
      <div className="relative flex flex-col items-start gap-5 pl-4">
        <span className="absolute bottom-1 left-[5px] top-1 w-px bg-white/25" aria-hidden />
        {chapters.map((chapter, index) => {
          const active = index === activeIndex;
          return (
            <div key={chapter.id} className="relative flex items-center gap-3">
              <span
                className={cn(
                  "relative z-10 flex h-3 w-3 items-center justify-center rounded-full border",
                  active ? "border-primary bg-primary/15" : "border-white/35 bg-transparent",
                )}
              />
              <span
                className={cn(
                  "text-[0.62rem] font-semibold tracking-[0.22em]",
                  active ? "text-white" : "text-white/35",
                )}
              >
                {chapter.id}
              </span>
              {active && (
                <span className="ml-1 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white">
                  {chapter.navLabel}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

function ContentCard({ chapter }: { chapter: Chapter }) {
  return (
    <div className="max-w-[22rem] rounded-2xl bg-[#F3EEE6]/95 p-7 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:max-w-[24rem] sm:p-8 lg:max-w-[26rem] lg:p-9">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary">
        {chapter.chapter}
      </p>
      <div className="mt-3 h-px w-10 bg-primary/70" />
      <h2 className="mt-6 font-display text-[clamp(1.55rem,2.4vw,2.15rem)] font-normal leading-[1.18] tracking-[-0.02em] text-foreground">
        {chapter.title}
      </h2>
      <p className="mt-5 text-[0.84rem] leading-[1.75] text-muted-foreground">{chapter.body}</p>
      <a
        href="#dissolve"
        className="group mt-8 inline-flex items-center gap-3 border-b border-foreground/15 pb-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-foreground transition-colors hover:text-primary"
      >
        Explore
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}

function HotspotOverlay({
  hotspots,
  wireframe,
}: {
  hotspots: Hotspot[];
  wireframe?: Chapter["wireframe"];
}) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {wireframe && (
        <div
          className="absolute rounded-sm border border-dashed border-white/70"
          style={{
            top: wireframe.top,
            left: wireframe.left,
            width: wireframe.width,
            height: wireframe.height,
          }}
        />
      )}
      {hotspots.map((spot) => (
        <div
          key={spot.label}
          className="absolute flex items-center"
          style={{ top: spot.top, right: spot.anchorRight }}
        >
          <span className="mr-3 h-2 w-2 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.12)]" />
          <span className="h-px w-10 bg-white/70" />
          <span className="ml-3 whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white">
            {spot.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function LayersOverlay({ labels }: { labels: string[] }) {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] md:block lg:w-[38%]">
      <div className="relative flex h-full items-center justify-end pr-8 lg:pr-14">
        <img
          src={layersPly}
          alt="Exploded plywood layers showing CP Ply core construction"
          className="max-h-[72%] w-auto max-w-[min(100%,22rem)] object-contain"
        />
        <div className="absolute inset-y-0 right-[34%] flex flex-col justify-center gap-10 lg:right-[36%] lg:gap-12">
          {labels.map((label) => (
            <div key={label} className="flex items-center">
              <span className="mr-3 whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white">
                {label}
              </span>
              <span className="h-px w-12 bg-white/70" />
              <span className="ml-3 h-2 w-2 rounded-full bg-white" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Scroll-driven home chapters — kitchen, living, wardrobe, bedroom */
export function HomeChapters() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const opacity0 = useTransform(scrollYProgress, [0, 0.22, 0.25], [1, 1, 0]);
  const opacity1 = useTransform(scrollYProgress, [0.22, 0.25, 0.47, 0.5], [0, 1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.47, 0.5, 0.72, 0.75], [0, 1, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.72, 0.75, 1], [0, 1, 1]);
  const opacities = [opacity0, opacity1, opacity2, opacity3];

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActiveIndex(Math.min(chapters.length - 1, Math.max(0, Math.floor(value * chapters.length))));
  });

  return (
    <section id="story" ref={ref} className="relative h-[400vh] bg-charcoal">
      <div className="sticky top-0 h-screen overflow-hidden">
        {chapters.map((chapter, index) => (
          <motion.div key={chapter.id} style={{ opacity: opacities[index] }} className="absolute inset-0">
            <img src={chapter.image} alt={chapter.alt} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/55 via-charcoal/10 to-charcoal/35" />
          </motion.div>
        ))}

        <ChapterNav activeIndex={activeIndex} />

        <div className="absolute inset-0 z-10 flex items-center px-6 md:px-10 lg:pl-28 lg:pr-14 xl:pl-36">
          {chapters.map((chapter, index) => (
            <motion.div
              key={chapter.id}
              style={{ opacity: opacities[index] }}
              className="absolute left-6 md:left-10 lg:left-28 xl:left-36"
            >
              <ContentCard chapter={chapter} />
            </motion.div>
          ))}
        </div>

        {chapters.map((chapter, index) => (
          <motion.div key={`overlay-${chapter.id}`} style={{ opacity: opacities[index] }} className="absolute inset-0">
            {chapter.layers ? (
              <LayersOverlay labels={chapter.layers.labels} />
            ) : (
              chapter.hotspots && (
                <HotspotOverlay hotspots={chapter.hotspots} wireframe={chapter.wireframe} />
              )
            )}
          </motion.div>
        ))}

        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
