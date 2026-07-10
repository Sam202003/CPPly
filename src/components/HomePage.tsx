"use client";

import { About } from "@/components/cinematic/About";
import { Water, Fire } from "@/components/cinematic/Elements";
import { Engineering } from "@/components/cinematic/Engineering";
import { Hero } from "@/components/cinematic/Hero";
import { HomeChapters } from "@/components/cinematic/HomeChapters";
import { InsideTheWall } from "@/components/cinematic/InsideTheWall";
import { SiteHeader } from "@/components/cinematic/SiteHeader";

export function HomePage() {
  return (
    <main className="bg-background">
      <SiteHeader />
      <Hero />
      <About />
      <HomeChapters />
      <InsideTheWall />
      <Engineering />
      <Water />
      <Fire />
    </main>
  );
}
