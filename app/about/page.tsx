import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { AboutPage } from "@/components/about/AboutPage";

const aboutSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-about-serif",
  display: "swap",
});

const aboutScript = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-about-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "About Us – CP Ply",
  description:
    "From humble beginnings in 1987 to India's first fully automatic plywood plant — decades of trust, engineered to last. Honestly Built Ply.",
};

export default function Page() {
  return (
    <div className={`${aboutSerif.variable} ${aboutScript.variable}`}>
      <AboutPage />
    </div>
  );
}
