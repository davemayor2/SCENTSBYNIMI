import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { perfumesPageData } from "@/data/perfumesData";

export const metadata: Metadata = {
  title: "Fine Fragrances | SCENTS BY NIMI — Luxury Perfumes in Lagos",
  description:
    "Explore long-lasting Eau de Parfums and Extraits de Parfum curated in Lagos by Scents by Nimi. Crafted to wear solo or layer effortlessly.",
};

export default function PerfumesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <CatalogGrid data={perfumesPageData} />
      </main>
      <Footer />
    </div>
  );
}
