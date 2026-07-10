"use client";

import { motion } from "motion/react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import brownPlywood from "@/assets/brownplywood.png";
import cpPlyLogo from "@/assets/CP PLY LOGO.png";
import pandaFooter from "@/assets/panda-footer.png";
import woodBarkLogo from "@/assets/woodbarklogo.png";
import { assetUrl, cn } from "@/lib/utils";

const gold = "#C5A47A";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Gallery", href: "/#story" },
] as const;

const solutionLinks = [
  { label: "Inside the Wall", href: "/#dissolve" },
  { label: "Engineering", href: "/#engineering" },
  { label: "WBRT Technology", href: "/#water" },
  { label: "Fire Resistance", href: "/#fire" },
] as const;

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
] as const;

function FooterLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "text-[0.78rem] leading-relaxed text-white/55 transition-colors hover:text-primary",
        className,
      )}
    >
      {children}
    </a>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-primary">
        {title}
      </p>
      <div className="mt-5 space-y-3">{children}</div>
    </div>
  );
}

/** Connect — redesigned site footer */
export function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden bg-[#0b0b0b] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${assetUrl(brownPlywood)})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-[#0b0b0b]/95 to-[#0b0b0b]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-white/10 py-16 md:py-20 lg:py-24"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <div className="max-w-2xl">
              <div className="mb-3 h-px w-8 bg-primary" />
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-primary">
                Connect With Us
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
                Some Things Are Built.
                <br />
                <span style={{ color: gold }}>Some Are Engineered.</span>
              </h2>
              <p className="mt-5 max-w-lg text-[0.92rem] leading-[1.85] text-white/60">
                Partner with CP Ply for plywood that performs under pressure, resists the elements,
                and carries a legacy of honest craftsmanship.
              </p>
            </div>

            <a
              href="mailto:hello@cpply.com"
              className="group inline-flex w-fit items-center gap-4 border-b border-primary pb-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white transition-colors hover:text-primary"
            >
              Start a Conversation
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16"
        >
          <div className="lg:col-span-4">
            <img
              src={assetUrl(cpPlyLogo)}
              alt="CP Ply"
              className="h-11 w-auto object-contain brightness-0 invert"
            />
            <p className="mt-5 max-w-xs text-[0.86rem] leading-[1.8] text-white/55">
              Honestly Built Ply. Engineered for the spaces that deserve better than ordinary.
            </p>
            <img
              src={assetUrl(woodBarkLogo)}
              alt=""
              aria-hidden
              className="mt-8 h-16 w-16 object-contain opacity-90"
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            <FooterColumn title="Explore">
              {exploreLinks.map((link) => (
                <FooterLink key={link.href + link.label} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Solutions">
              {solutionLinks.map((link) => (
                <FooterLink key={link.href + link.label} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>
          </div>

          <div className="lg:col-span-3">
            <FooterColumn title="Contact">
              <a
                href="mailto:hello@cpply.com"
                className="flex items-start gap-3 text-[0.78rem] text-white/55 transition-colors hover:text-primary"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.4} />
                hello@cpply.com
              </a>
              <a
                href="tel:+919800000000"
                className="flex items-start gap-3 text-[0.78rem] text-white/55 transition-colors hover:text-primary"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.4} />
                +91 98000 00000
              </a>
              <p className="flex items-start gap-3 text-[0.78rem] leading-relaxed text-white/55">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.4} />
                Maharashtra, India
              </p>
            </FooterColumn>

            <div id="dealer-network" className="mt-10 rounded-xl border border-white/10 bg-white/4 p-5">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-primary">
                Dealer Network
              </p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-white/55">
                600+ partners across India. Find the one nearest to you.
              </p>
              <a
                href="#contact"
                className="group mt-4 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:text-primary"
              >
                Find a Dealer
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 }}
          className="flex flex-col gap-6 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-[0.72rem] tracking-[0.12em] text-white/40">
              © 2026 CP Ply. All rights reserved.
            </p>
            {legalLinks.map((link) => (
              <FooterLink key={link.label} href={link.href} className="text-[0.72rem] text-white/40">
                {link.label}
              </FooterLink>
            ))}
          </div>

          <img
            src={assetUrl(pandaFooter)}
            alt="The CP Ply panda resting on plywood"
            width={800}
            height={800}
            loading="lazy"
            className="w-16 self-end opacity-90 md:w-20 md:self-auto"
          />
        </motion.div>
      </div>
    </footer>
  );
}
