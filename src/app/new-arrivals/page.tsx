import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { EditorialCollectionView } from "@/components/catalog/EditorialCollectionView";
import { newArrivalsPageData } from "@/data/newArrivalsData";

export const metadata: Metadata = {
  title: "New Arrivals | SCENTS BY NIMI — New Fragrance Drops in Lagos",
  description:
    "New Notes, Now Here. Discover the latest luxury perfumes, concentrated oils, and limited-edition layering combos curated in Lagos by Scents by Nimi.",
};

export default function NewArrivalsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <EditorialCollectionView data={newArrivalsPageData} />
      </main>
      <Footer />
    </div>
  );
}
