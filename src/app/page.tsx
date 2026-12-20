import React from "react";
import { Navbar } from "@/components/home/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { EssentialsToCategories } from "@/components/home/EssentialsToCategories";
import { LatestProducts } from "@/components/home/LatestProducts";
import { BrandPhilosophy } from "@/components/home/BrandPhilosophy";
import { JourneyBanner } from "@/components/home/JourneyBanner";
import { TikTokStrip } from "@/components/home/TikTokStrip";
import { Footer } from "@/components/home/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <EssentialsToCategories />
        <LatestProducts />
        <BrandPhilosophy />
        <JourneyBanner />
        <TikTokStrip />
      </main>
      <Footer />
    </div>
  );
}
