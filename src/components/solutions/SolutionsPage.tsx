"use client";

import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionsSectors } from "@/components/solutions/SolutionsSectors";
import { SiteHeader } from "@/components/cinematic/SiteHeader";

export function SolutionsPage() {
  return (
    <main className="bg-black">
      <SiteHeader tone="dark" />
      <SolutionsHero />
      <SolutionsSectors />
    </main>
  );
}
