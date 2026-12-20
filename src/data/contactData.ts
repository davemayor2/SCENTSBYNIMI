import { brandMeta } from "@/data/homeData";

export type SupportIconKey = "mail" | "phone" | "mapPin" | "clock";

export interface SupportDetailItem {
  id: string;
  icon: SupportIconKey;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export interface ContactPageData {
  header: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
  };
  supportCard: {
    title: string;
    items: SupportDetailItem[];
    image: string;
    imageAlt: string;
  };
  formCard: {
    heading: string;
    description: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successBody: string;
    resetLabel: string;
    whatsappCtaLabel: string;
    whatsappHref: string;
  };
}

/**
 * Contact page data (`/contact`).
 * Update email, WhatsApp number, hours, or support card photography here.
 */
export const contactPageData: ContactPageData = {
  header: {
    eyebrow: "GET IN TOUCH",
    headingLine1: "We’d Love to",
    headingLine2: "Hear From You.",
    description:
      "Whether you have a question about an order, need help pairing a layering combo, or simply want a scent recommendation, our team is here to help.",
  },
  supportCard: {
    title: "Customer Support",
    items: [
      {
        id: "support-email",
        icon: "mail",
        label: "Email",
        value: "hello@scentsbynimi.com",
        href: "mailto:hello@scentsbynimi.com",
      },
      {
        id: "support-phone",
        icon: "phone",
        label: "Phone/WhatsApp",
        value: brandMeta.whatsappDisplay,
        href: "https://wa.me/2349071290789",
        external: true,
      },
      {
        id: "support-location",
        icon: "mapPin",
        label: "Location",
        value: "Lagos, Nigeria (Online Store) • Nationwide Delivery",
      },
      {
        id: "support-hours",
        icon: "clock",
        label: "Support Hours",
        value: "Monday–Saturday, 9:00 AM–6:00 PM WAT",
      },
    ],
    image: "/images/banner/journey-banner.jpg",
    imageAlt:
      "Warm amber glass perfume bottle on a vintage tray with candles and eucalyptus",
  },
  formCard: {
    heading: "Send Us a Message.",
    description:
      "Thank you for reaching out to SCENTS BY NIMI. Fill in the form and our team will get back to you as soon as possible.",
    submitLabel: "Send Message",
    submittingLabel: "Sending...",
    successTitle: "Message Received.",
    successBody:
      "Thank you for writing to SCENTS BY NIMI. Our Lagos concierge team will reply to your email shortly—usually within a few business hours.",
    resetLabel: "Send Another Message",
    whatsappCtaLabel: "Chat on WhatsApp",
    whatsappHref: "https://wa.me/2349071290789",
  },
};
