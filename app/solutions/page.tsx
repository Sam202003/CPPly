import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { SolutionsPage } from "@/components/solutions/SolutionsPage";

const solutionsSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-solutions-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solutions – CP Ply",
  description:
    "Crafted for every space. Built for every purpose. CP Ply wood solutions for homes, commercial spaces, builders, hospitality, OEM partners, and institutions.",
};

export default function Page() {
  return (
    <div className={solutionsSerif.variable}>
      <SolutionsPage />
    </div>
  );
}
