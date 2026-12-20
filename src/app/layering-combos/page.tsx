import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { LayeringCombosView } from "@/components/combos/LayeringCombosView";
import { layeringCombosPageData } from "@/data/layeringCombosData";

export const metadata: Metadata = {
  title: "Layering Combos | SCENTS BY NIMI — Perfume & Oil Pairings in Lagos",
  description:
    "Pairings, Perfected. Discover expertly matched perfume oils and sprays curated in Lagos by Scents by Nimi to amplify projection and create a lasting signature scent.",
};

export default function LayeringCombosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <LayeringCombosView data={layeringCombosPageData} />
      </main>
      <Footer />
    </div>
  );
}
