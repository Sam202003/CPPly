import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { ProductsPage } from "@/components/products/ProductsPage";

const productsSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-products-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Products – CP Ply",
  description:
    "Crafted to perform. Built to inspire. Explore CP Ply’s range of plywood and panel solutions — strength, durability, and elegance in every layer.",
};

export default function Page() {
  return (
    <div className={productsSerif.variable}>
      <ProductsPage />
    </div>
  );
}
