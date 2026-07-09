import { ChevronDown, Menu } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import cpPlyLogo from "@/assets/CP PLY LOGO.png";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#engineering" },
  { label: "Solutions", href: "#water" },
  { label: "Gallery", href: "#story" },
  { label: "Connect", href: "#contact", hasChevron: true },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClass = cn(
    "inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-charcoal transition-colors hover:text-primary",
    !scrolled &&
      "[text-shadow:0_1px_3px_rgba(255,255,255,0.9),0_0_12px_rgba(255,255,255,0.5)]",
  );

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-charcoal/8 bg-background/90 shadow-[0_1px_0_rgba(24,24,24,0.04)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, delay: 0.6 }}
    >
      <div className="flex items-center gap-6 px-6 py-4 md:px-10 lg:px-14">
        <a href="#" className="shrink-0">
          <img
            src={cpPlyLogo}
            alt="CP Ply – Honestly Built Ply"
            className="h-10 w-auto object-contain md:h-12"
          />
        </a>

        <nav
          className="hidden flex-1 items-center justify-center gap-7 xl:flex xl:gap-9"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a key={link.href + link.label} href={link.href} className={navClass}>
              {link.label}
              {"hasChevron" in link && link.hasChevron ? (
                <ChevronDown className="h-3 w-3" strokeWidth={1.75} />
              ) : null}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={cn(
            "ml-auto flex h-10 w-10 items-center justify-center rounded-full border text-charcoal transition-colors hover:border-primary hover:text-primary xl:hidden",
            scrolled ? "border-charcoal/20" : "border-charcoal/30 bg-background/40 backdrop-blur-sm",
          )}
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="hidden w-[7.5rem] shrink-0 xl:block" aria-hidden />
      </div>
    </motion.header>
  );
}
