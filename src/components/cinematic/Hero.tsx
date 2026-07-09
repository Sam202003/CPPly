import { motion, useScroll, useTransform } from "motion/react";
import { Play } from "lucide-react";
import { useCallback, useRef } from "react";
import heroVideo from "@/assets/Why_are_uh_chnging_the_image_o.mp4";

const HERO_VIDEO_START = 5;

const headlineLines = [
  { text: "Some Things", accent: false },
  { text: "Are Built.", accent: false },
  { text: "Some Are", accent: false },
  { text: "Engineered.", accent: true },
] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const startHeroVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.currentTime < HERO_VIDEO_START) {
      video.currentTime = HERO_VIDEO_START;
    }

    void video.play().catch(() => {});
  }, []);

  const handleVideoLoaded = useCallback(() => {
    startHeroVideo();
  }, [startHeroVideo]);

  const handleVideoEnded = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = HERO_VIDEO_START;
    void video.play().catch(() => {});
  }, []);

  const handleVideoTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.currentTime >= HERO_VIDEO_START) return;

    video.currentTime = HERO_VIDEO_START;
  }, []);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-charcoal">
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden
          onLoadedData={handleVideoLoaded}
          onEnded={handleVideoEnded}
          onTimeUpdate={handleVideoTimeUpdate}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-charcoal/50" />

      <motion.div
        style={{ opacity }}
        className="absolute inset-0 z-10 flex items-center px-6 md:px-10 lg:px-14"
      >
        <div className="max-w-2xl">
          <h1 className="headline-hero text-foreground">
            {headlineLines.map((line, li) => (
              <span key={line.text} className="block overflow-hidden">
                <motion.span
                  className={`block ${line.accent ? "text-primary" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.4, delay: 1 + li * 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.a
            href="#story"
            className="group mt-10 inline-flex items-center gap-4 text-foreground/80 transition-colors hover:text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 2.2 }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/30 transition-colors group-hover:border-primary group-hover:text-primary">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
            <span className="eyebrow">Explore</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll cue — bottom left */}
      <motion.div
        className="absolute bottom-10 left-6 z-10 flex items-end gap-3 md:left-10 lg:left-14"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 2.6 }}
      >
        <motion.div
          className="h-16 w-px bg-gradient-to-b from-transparent via-foreground/50 to-transparent"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <span
          className="eyebrow pb-1 text-[0.6rem] text-foreground/60"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Scroll
        </span>
      </motion.div>

      {/* Scene indicator — right */}
      <motion.div
        className="absolute bottom-1/2 right-6 z-10 hidden translate-y-1/2 flex-col items-center gap-4 md:flex lg:right-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 2.8 }}
      >
        <span className="eyebrow text-[0.6rem] text-foreground/60">01 Scene</span>
        <div className="flex flex-col items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-foreground/25" />
          ))}
        </div>
      </motion.div>

      {/* Tagline — bottom right */}
      <motion.p
        className="absolute bottom-10 right-6 z-10 hidden max-w-[10rem] text-right text-[0.6rem] font-medium uppercase leading-relaxed tracking-[0.25em] text-foreground/50 md:block lg:right-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 3 }}
      >
        Beauty on the outside.
        <br />
        Engineering within.
      </motion.p>
    </section>
  );
}
