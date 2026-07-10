"use client";

import { AboutHero } from "@/components/about/AboutHero";
import { MeetCPPanda } from "@/components/about/MeetCPPanda";
import { OurJourney } from "@/components/about/OurJourney";
import { OurPromise } from "@/components/about/OurPromise";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { SiteHeader } from "@/components/cinematic/SiteHeader";

export function AboutPage() {
  return (
    <main className="bg-black">
      <SiteHeader tone="dark" />
      <AboutHero />
      <WhoWeAre />
      <MeetCPPanda />
      <OurJourney />
      <OurPromise />
    </main>
  );
}
