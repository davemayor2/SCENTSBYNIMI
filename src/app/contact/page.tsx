import type { Metadata } from "next";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { ContactView } from "@/components/contact/ContactView";
import { contactPageData } from "@/data/contactData";

export const metadata: Metadata = {
  title: "Contact Us | SCENTS BY NIMI — Lagos Fragrance Concierge",
  description:
    "Get in touch with Scents by Nimi in Lagos, Nigeria. Reach us by email, WhatsApp (09071290789), or message form for orders, layering advice, and nationwide delivery.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar />
      <main id="main-content" className="flex-1">
        <ContactView data={contactPageData} />
      </main>
      <Footer />
    </div>
  );
}
