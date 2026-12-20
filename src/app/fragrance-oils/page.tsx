import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { fragranceOilsPageData } from "@/data/fragranceOilsData";

export const metadata: Metadata = {
  title: "Concentrated Oils | SCENTS BY NIMI — Fragrance Oils in Lagos",
  description:
    "Pure, undiluted dropper and roll-on fragrance oils curated in Lagos by Scents by Nimi. Designed to ground your daily layering routine or stand unmistakably on its own.",
};

export default function FragranceOilsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <CatalogGrid data={fragranceOilsPageData} />
      </main>
      <Footer />
    </div>
  );
}
