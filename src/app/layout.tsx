import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Abhaya_Libre,
  Libre_Baskerville,
} from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { getAvailableLocalImages } from "@/lib/availableImages";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const abhayaLibre = Abhaya_Libre({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-abhaya-libre",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SCENTS BY NIMI | Luxury Perfumes, Oils & Layering Combos — Lagos",
  description:
    "Discover long-lasting luxury perfumes, concentrated fragrance oils, and custom layering combos curated in Lagos, Nigeria with swift nationwide delivery.",
  keywords: [
    "Scents by Nimi",
    "Lagos perfume store",
    "fragrance oils Nigeria",
    "perfume layering combos",
    "luxury perfumes Lagos",
  ],
};

export const viewport: Viewport = {
  themeColor: "#FFF4ED",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const availableImages = getAvailableLocalImages();

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${abhayaLibre.variable} ${libreBaskerville.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-dark-brown antialiased">
        <AppProviders availableImages={availableImages}>{children}</AppProviders>
      </body>
    </html>
  );
}
