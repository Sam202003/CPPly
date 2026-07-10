"use client";

import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ProductsHero } from "@/components/products/ProductsHero";
import { SolutionsSectors } from "@/components/solutions/SolutionsSectors";
import { SiteHeader } from "@/components/cinematic/SiteHeader";

export function ProductsPage() {
  return (
    <main className="bg-black">
      <SiteHeader tone="dark" />
      <ProductsHero />
      <ProductCatalog />
      <SolutionsSectors />
    </main>
  );
}
