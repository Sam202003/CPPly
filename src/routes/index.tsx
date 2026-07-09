import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/cinematic/Hero";
import { About } from "@/components/cinematic/About";
import { SiteHeader } from "@/components/cinematic/SiteHeader";
import { HomeChapters } from "@/components/cinematic/HomeChapters";
import { InsideTheWall } from "@/components/cinematic/InsideTheWall";
import { Engineering } from "@/components/cinematic/Engineering";
import { Water, Fire } from "@/components/cinematic/Elements";
import { Footer } from "@/components/cinematic/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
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
      <Footer />
    </main>
  );
}
