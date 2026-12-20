import React from "react";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { PillButton } from "@/components/ui/PillButton";
import { brandMeta } from "@/data/homeData";

interface PlaceholderPageProps {
  kicker: string;
  title: string;
  description: string;
}

export function PlaceholderPage({
  kicker,
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-dark-brown/12 bg-pure-white/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {kicker}
        </span>

        <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.06] text-pure-black">
          {title}
        </h1>

        <p className="mt-4 max-w-[540px] text-sm leading-relaxed text-dark-brown/75 sm:text-base">
          {description}
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <PillButton href="/" label="Back to Homepage" variant="dark" />
          <PillButton
            href={brandMeta.whatsappHref}
            label={`Order on WhatsApp (${brandMeta.whatsappDisplay})`}
            variant="white"
            external
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
