import { motion } from "motion/react";
import { Leaf, Shield, Users } from "lucide-react";
import type { CSSProperties } from "react";
import aboutImage from "@/assets/hero2.png";
import brownPlywood from "@/assets/brownplywood.png";
import woodBarkLogo from "@/assets/woodbarklogo.png";
import { assetUrl, cn } from "@/lib/utils";

const gold = "#B89C7E";

const stats = [
  {
    icon: TreeRingsIcon,
    title: "37+ Years",
    subtitle: "Of Legacy",
  },
  {
    icon: Users,
    title: "Generations of Trust",
    subtitle: "One Family. One Promise.",
  },
  {
    icon: Shield,
    title: "Honestly Built",
    subtitle: "Ethics in Every Layer",
  },
  {
    icon: Leaf,
    title: "Sustainable by Choice",
    subtitle: "Better for People. Better for Planet.",
  },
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
      strokeWidth="1.25"
      aria-hidden
    >
      <circle cx="24" cy="24" r="17" />
      <circle cx="24" cy="24" r="12" />
      <circle cx="24" cy="24" r="7" />
      <circle cx="24" cy="24" r="2.5" />
    </svg>
  );
}

/** About Us — second section after hero */
export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-[#121212] bg-cover bg-center py-16 lg:flex lg:h-screen lg:max-h-screen lg:min-h-0 lg:flex-col lg:justify-center lg:overflow-hidden lg:py-6"
      style={{ backgroundImage: `url(${assetUrl(brownPlywood)})` }}
    >
      <div className="absolute inset-0 bg-[#121212]/35" aria-hidden />
      <div className="relative z-10 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:justify-center">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 overflow-hidden px-6 lg:min-h-0 lg:grid-cols-[2fr_3fr] lg:gap-12 lg:px-14">
        {/* Left — copy (40%) */}
        <div className="min-w-0 lg:max-w-none">
          <motion.p
            className="text-[0.65rem] font-semibold uppercase tracking-[0.38em] lg:text-[0.62rem]"
            style={{ color: gold }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            About Us
          </motion.p>

          <motion.h2
            className="mt-4 font-display text-[clamp(1.85rem,3.6vw,2.65rem)] font-extralight leading-[1.1] tracking-[-0.02em] lg:mt-5"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-white">A Legacy</span>
            <span className="block text-white">Built on Trust.</span>
            <span className="block" style={{ color: gold }}>
              Driven by
            </span>
            <span className="block" style={{ color: gold }}>
              Excellence.
            </span>
          </motion.h2>

          <motion.div
            className="mt-5 h-px w-[4rem] lg:mt-6"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left", backgroundColor: gold }}
          />

          <motion.p
            className="mt-5 max-w-[32rem] text-[0.88rem] leading-[1.75] text-[#9A9690] lg:mt-6 lg:text-[0.84rem] lg:leading-[1.65]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            CP has been one of the most appreciated and trusted names for offering plywood and
            related products for decades. We took our first steps in the trade in 1987, and soon
            became one of India&apos;s first importers of decorative plywood and fancy veneers, a
            legacy now carried forward by the second generation of the CP family with quality,
            innovation, and trusted service.
          </motion.p>
        </div>

        {/* Right — image with card on top (60%) */}
        <motion.div
          className="relative min-w-0 w-full"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative overflow-hidden rounded-[12px] lg:max-h-[min(46vh,22rem)]">
            <img
              src={assetUrl(aboutImage)}
              alt="Luxury interior with warm wood cabinetry and mountain views"
              width={1200}
              height={900}
              loading="lazy"
              className="h-[16rem] w-full object-cover sm:h-[18rem] lg:h-[min(46vh,22rem)] lg:max-h-[22rem]"
            />

            <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center px-3 pb-3 sm:px-4 sm:pb-4 lg:px-4 lg:pb-4">
              <div className="w-full max-w-[34rem] rounded-lg border border-white/[0.08] bg-[#232323]/95 px-4 py-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)] backdrop-blur-md sm:px-5 sm:py-4">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <img
                    src={assetUrl(woodBarkLogo)}
                    alt=""
                    aria-hidden
                    width={717}
                    height={687}
                    className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[0.58rem] font-semibold uppercase tracking-[0.28em] sm:text-[0.6rem]"
                      style={{ color: gold }}
                    >
                      Honestly Built.
                    </p>
                    <p className="mt-1.5 text-[0.72rem] leading-[1.6] text-[#B5B1AB] sm:text-[0.74rem]">
                      From carefully selected raw materials to precision engineering, every CP
                      product is a promise of honesty, performance, and long-lasting beauty.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mx-auto mt-10 w-full max-w-[1280px] shrink-0 border-t border-[#B89C7E]/25 px-6 pt-6 lg:mt-6 lg:px-14 lg:pt-5"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={cn(
                  "flex items-center gap-3 lg:px-4 xl:px-6",
                  index > 0 && "sm:border-[#B89C7E]/25 sm:max-lg:border-t sm:max-lg:pt-8",
                  index % 2 === 1 && "sm:max-lg:border-l sm:max-lg:pl-6",
                  index > 0 && "lg:border-l lg:border-[#B89C7E]/25",
                )}
              >
                {Icon === TreeRingsIcon ? (
                  <TreeRingsIcon className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" style={{ color: gold }} />
                ) : (
                  <Icon
                    className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
                    style={{ color: gold }}
                    strokeWidth={1.25}
                  />
                )}
                <div className="min-w-0">
                  <p
                    className="text-[0.62rem] font-bold uppercase leading-tight tracking-[0.12em] sm:text-[0.66rem]"
                    style={{ color: gold }}
                  >
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] leading-snug text-[#C4B8A8] sm:text-[0.72rem]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
      </div>
    </section>
  );
}
