import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { Footer } from "@/components/cinematic/Footer";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteDescription =
  "Engineered plywood for luxury architecture. 100% hardwood core, zero gaps, NFIT, WBRT and VPT technology. Honestly built since 1987.";

const ogImage =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/02a85acb-156b-448d-a01d-c2798489b61c/id-preview-a0452179--c2c8863e-84c0-428d-9ff3-e609659a2d35.lovable.app-1783580327885.png";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "CP Ply – Honestly Built Ply",
  description: siteDescription,
  authors: [{ name: "CP Ply" }],
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "CP Ply – Honestly Built Ply",
    description: siteDescription,
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "CP Ply – Honestly Built Ply",
    description: siteDescription,
    images: [ogImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${manrope.variable} antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
