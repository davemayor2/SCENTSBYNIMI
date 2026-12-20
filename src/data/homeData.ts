export interface NavLink {
  label: string;
  href: string;
}

export interface TrustItem {
  id: string;
  label: string;
  href: string;
}

export interface EssentialCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  row: "top" | "bottom";
  pairGroup?: "left" | "right";
  desktopRotate: number;
  mobileRotate: number;
  parallaxOffset: number;
}

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  featuredCenter?: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  notes: string;
  priceNaira: string;
  tag?: string;
  image: string;
  href: string;
}

export interface PhilosophyPillar {
  id: string;
  title: string;
  summary: string;
  detail: string;
  icon: "sparkles" | "layers" | "gem" | "truck";
}

export interface TikTokReel {
  id: string;
  title: string;
  views: string;
  image: string;
  videoSrc?: string;
  href: string;
}

export const brandMeta = {
  name: "SCENTS BY NIMI",
  wordmark: "SCENTSBYNIMI",
  logoPath: "/images/brand/logo.png",
  footerBadgePath: "/images/brand/footer-badge.jpg",
  city: "Lagos, Nigeria",
  whatsappDisplay: "09071290789",
  whatsappHref: "https://wa.me/2349071290789?text=Hello%20Scents%20by%20Nimi%2C%20I%20would%20love%20to%20find%20my%20signature%20scent.",
  tiktokHandle: "@scentsbynimi",
  tiktokUrl: "https://www.tiktok.com/@scentsbynimi",
  instagramUrl: "https://www.instagram.com/scentsbynimi",
  facebookUrl: "https://www.facebook.com/scentsbynimi",
  copyright: "© 2026 SCENTSBYNIMI. All rights reserved.",
};

export const navLinks: NavLink[] = [
  { label: "Perfumes", href: "/perfumes" },
  { label: "Fragrance Oils", href: "/fragrance-oils" },
  { label: "Layering Combos", href: "/layering-combos" },
  { label: "New Arrivals", href: "/new-arrivals" },
];

export const contactLink: NavLink = {
  label: "Contact",
  href: "/contact",
};

export const heroData = {
  backgroundImage: "/images/hero/hero-bg.jpg",
  backgroundAlt: "Faceted luxury glass perfume bottle resting on soft blush satin",
  eyebrow: "Luxury Fragrance · Lagos",
  headlinePrefix: "Crafted for the ",
  headlineAccent: "Art",
  headlineSuffixLine1: " of Everyday",
  headlineSuffixLine2: "Confidence.",
  subheading:
    "Discover long-lasting perfumes, concentrated fragrance oils, and bespoke layering combos curated in Lagos to linger effortlessly from morning to midnight.",
  primaryCta: {
    label: "Shop Collection",
    href: "/shop",
  },
  secondaryCta: {
    label: "Explore Combos",
    href: "/layering-combos",
  },
  floatingCard: {
    image: "/images/hero/hero-card.jpg",
    imageAlt: "Sunlit golden amber perfume bottle from Scents by Nimi",
    kicker: "Curated in Lagos",
    title: "Discover Your Signature Scent",
    href: "/new-arrivals",
  },
};

export const trustStripItems: TrustItem[] = [
  { id: "authentic", label: "100% Authentic Fragrances", href: "/perfumes" },
  {
    id: "dispatch",
    label: "Fast Lagos Dispatch & Nationwide Delivery",
    href: "/contact",
  },
  { id: "layering", label: "Custom Layering Sets", href: "/layering-combos" },
];

export const curatedEssentialsData = {
  heading: "CURATED ESSENTIALS",
  cards: [
    {
      id: "ess-1",
      title: "Warm Amber",
      subtitle: "Eau de Parfum",
      image: "/images/essentials/essential-1.jpg",
      href: "/perfumes",
      row: "top",
      desktopRotate: -7,
      mobileRotate: -2.5,
      parallaxOffset: -18,
    },
    {
      id: "ess-2",
      title: "Pure Oil Drops",
      subtitle: "Concentrated Oil",
      image: "/images/essentials/essential-2.jpg",
      href: "/fragrance-oils",
      row: "top",
      desktopRotate: 5,
      mobileRotate: 2,
      parallaxOffset: 14,
    },
    {
      id: "ess-3",
      title: "Evening Sillage",
      subtitle: "Signature Edit",
      image: "/images/essentials/essential-3.jpg",
      href: "/new-arrivals",
      row: "top",
      desktopRotate: -4,
      mobileRotate: -2,
      parallaxOffset: -12,
    },
    {
      id: "ess-4",
      title: "Lagos Golden Hour",
      subtitle: "Layering Pairing",
      image: "/images/essentials/essential-4.jpg",
      href: "/layering-combos",
      row: "top",
      desktopRotate: 8,
      mobileRotate: 2.5,
      parallaxOffset: 20,
    },
    {
      id: "ess-5",
      title: "Soft Musk",
      subtitle: "Skin Scent",
      image: "/images/essentials/essential-5.jpg",
      href: "/fragrance-oils",
      row: "bottom",
      pairGroup: "left",
      desktopRotate: 6,
      mobileRotate: 2,
      parallaxOffset: 16,
    },
    {
      id: "ess-6",
      title: "Velvet Rose",
      subtitle: "Daily Mist",
      image: "/images/essentials/essential-6.jpg",
      href: "/perfumes",
      row: "bottom",
      pairGroup: "left",
      desktopRotate: -5,
      mobileRotate: -2.5,
      parallaxOffset: -14,
    },
    {
      id: "ess-7",
      title: "Spiced Vanilla",
      subtitle: "Combo Base",
      image: "/images/essentials/essential-7.jpg",
      href: "/layering-combos",
      row: "bottom",
      pairGroup: "right",
      desktopRotate: -3,
      mobileRotate: -2,
      parallaxOffset: -16,
    },
    {
      id: "ess-8",
      title: "Royal Oud",
      subtitle: "Reserve Oil",
      image: "/images/essentials/essential-8.jpg",
      href: "/fragrance-oils",
      row: "bottom",
      pairGroup: "right",
      desktopRotate: 7,
      mobileRotate: 2.5,
      parallaxOffset: 18,
    },
  ] as EssentialCard[],
};

/**
 * Pinned scroll collage cards (Curated Essentials -> Scents Worth Keeping).
 * startPos values are % offsets from the centre of the sticky stage frame
 * (x = % of frame width, y = % of frame height). Leave videoSrc empty to render
 * the grey placeholder card; drop a file into /public/videos/essentials/ and set
 * videoSrc (e.g. "/videos/essentials/essential-1.mp4") to switch to video.
 */
export interface EssentialsCard {
  id: string;
  title: string;
  videoSrc?: string;
  posterSrc?: string;
  startPos: {
    desktop: { x: number; y: number };
    mobile: { x: number; y: number };
  };
  startRotate: { desktop: number; mobile: number };
  zIndex: number;
  convergeRange: [number, number];
}

export const essentialsCards: EssentialsCard[] = [
  // Top row (desktop) / top 2x2 cluster (mobile)
  {
    id: "essential-1",
    title: "Warm Amber",
    videoSrc: "/images/curated_essentials/4,500 naira each.mp4",
    posterSrc: "",
    startPos: { desktop: { x: -36, y: -28 }, mobile: { x: -44, y: -27 } },
    startRotate: { desktop: -7, mobile: -11 },
    zIndex: 1,
    convergeRange: [0.18, 0.62],
  },
  {
    id: "essential-2",
    title: "Pure Oil Drops",
    videoSrc: "/images/curated_essentials/5,500 naira each.mp4",
    posterSrc: "",
    startPos: { desktop: { x: -12, y: -31 }, mobile: { x: -11, y: -44 } },
    startRotate: { desktop: 5, mobile: 10 },
    zIndex: 5,
    convergeRange: [0.08, 0.48],
  },
  {
    id: "essential-3",
    title: "Evening Sillage",
    videoSrc: "/images/curated_essentials/12,000 naira each.mp4",
    posterSrc: "",
    startPos: { desktop: { x: 12, y: -30 }, mobile: { x: 9, y: -26 } },
    startRotate: { desktop: -4, mobile: 6 },
    zIndex: 6,
    convergeRange: [0.1, 0.5],
  },
  {
    id: "essential-4",
    title: "Lagos Golden Hour",
    videoSrc: "/images/curated_essentials/28,500 naira.mp4",
    posterSrc: "",
    startPos: { desktop: { x: 36, y: -27 }, mobile: { x: 42, y: -34 } },
    startRotate: { desktop: 8, mobile: -12 },
    zIndex: 2,
    convergeRange: [0.2, 0.62],
  },
  // Bottom row: two grouped left, two grouped right (desktop) / bottom 2x2 cluster (mobile)
  {
    id: "essential-5",
    title: "Soft Musk",
    videoSrc: "/images/curated_essentials/30,000 naira.mp4",
    posterSrc: "",
    startPos: { desktop: { x: -36, y: 29 }, mobile: { x: -43, y: 27 } },
    startRotate: { desktop: 6, mobile: 11 },
    zIndex: 3,
    convergeRange: [0.2, 0.62],
  },
  {
    id: "essential-6",
    title: "Velvet Rose",
    videoSrc: "/images/curated_essentials/36,000 naira.mp4",
    posterSrc: "",
    startPos: { desktop: { x: -19, y: 30 }, mobile: { x: 11, y: 27 } },
    startRotate: { desktop: -5, mobile: -6 },
    zIndex: 7,
    convergeRange: [0.1, 0.5],
  },
  {
    id: "essential-7",
    title: "Spiced Vanilla",
    videoSrc: "/images/curated_essentials/50,000 naira.mp4",
    posterSrc: "",
    startPos: { desktop: { x: 19, y: 29 }, mobile: { x: -9, y: 45 } },
    startRotate: { desktop: -3, mobile: -9 },
    zIndex: 8,
    convergeRange: [0.08, 0.48],
  },
  {
    id: "essential-8",
    title: "Royal Oud",
    videoSrc: "/images/curated_essentials/88,000 naira.mp4",
    posterSrc: "",
    startPos: { desktop: { x: 36, y: 30 }, mobile: { x: 42, y: 36 } },
    startRotate: { desktop: 7, mobile: 12 },
    zIndex: 4,
    convergeRange: [0.18, 0.62],
  },
];

export const scentsWorthKeepingData = {
  heading: "Scents Worth Keeping.",
  description:
    "Each bottle and oil in our collection is chosen for depth, warmth, and staying power—built to wear solo or layered into something unmistakably yours.",
  backgroundImage: "/images/categories/section-bg.jpg",
  backgroundAlt: "Warm ambient row of amber luxury perfume bottles",
  cta: {
    label: "View All Fragrances",
    href: "/shop",
  },
  categories: [
    {
      id: "everyday-perfumes",
      title: "Everyday Perfumes",
      subtitle: "Effortless sprays for workdays & weekends",
      image: "/images/categories/everyday-perfumes.jpg",
      href: "/perfumes",
    },
    {
      id: "concentrated-oils",
      title: "Concentrated Oils",
      subtitle: "Rich alcohol-free pulse-point oils",
      image: "/images/categories/concentrated-oils.jpg",
      href: "/fragrance-oils",
      featuredCenter: true,
    },
    {
      id: "layering-combos",
      title: "Layering Combos",
      subtitle: "Paired oils & EDPs for 12+ hour trails",
      image: "/images/categories/layering-combos.jpg",
      href: "/layering-combos",
    },
  ] as CategoryShowcaseItem[],
};

export const latestProductsData = {
  heading: "The Latest in SCENTS BY NIMI",
  intro:
    "Freshly bottled arrivals and most-requested layering pairings, ready for swift dispatch across Lagos and nationwide.",
  products: [
    {
      id: "prod-1",
      slug: "velvet-amber-elixir",
      name: "Velvet Amber Elixir",
      notes: "Warm amber, toasted vanilla bean, cashmere wood",
      priceNaira: "₦38,500",
      tag: "Bestseller",
      image: "/images/products/velvet-amber-elixir.jpg",
      href: "/products/velvet-amber-elixir",
    },
    {
      id: "prod-2",
      slug: "nimis-silk-oud-oil",
      name: "Nimi's Silk Oud Oil",
      notes: "Smoky agarwood, spiced saffron, honeyed musk",
      priceNaira: "₦22,000",
      tag: "Pure Oil",
      image: "/images/products/silk-oud-oil.jpg",
      href: "/products/nimis-silk-oud-oil",
    },
    {
      id: "prod-3",
      slug: "golden-hour-duo",
      name: "Golden Hour Duo",
      notes: "Orange blossom EDP + whipped vanilla body oil",
      priceNaira: "₦54,000",
      tag: "Layering Set",
      image: "/images/products/golden-hour-duo.jpg",
      href: "/products/golden-hour-duo",
    },
    {
      id: "prod-4",
      slug: "midnight-fleur",
      name: "Midnight Fleur",
      notes: "Blackcurrant, night-blooming jasmine, creamy sandalwood",
      priceNaira: "₦42,000",
      tag: "New Arrival",
      image: "/images/products/midnight-fleur.jpg",
      href: "/products/midnight-fleur",
    },
  ] as ProductItem[],
};

export const philosophyData = {
  headingPrefix: "Less, But ",
  headingAccent: "Better.",
  image: "/images/philosophy/brand-story.jpg",
  imageAlt: "Hands gracefully holding a sculpted glass perfume bottle",
  intro:
    "At Scents by Nimi, we believe a fragrance wardrobe shouldn't be crowded—it should be intentional. Every perfume, oil, and combo is hand-tested in Lagos humidity so it stays rich, memorable, and effortlessly wearable.",
  defaultActiveId: "layering",
  pillars: [
    {
      id: "longevity",
      title: "Lasting Longevity",
      summary:
        "High-concentration blends selected to hold their character through busy Lagos days and warm evenings.",
      detail:
        "Every bottle is curated for impressive skin projection and 8 to 14 hours of wear without fading into a generic dry-down.",
      icon: "sparkles",
    },
    {
      id: "layering",
      title: "The Art of Layering",
      summary:
        "Seamless oil-and-spray pairings crafted to create a scent uniquely yours.",
      detail: "",
      icon: "layers",
    },
    {
      id: "everyday-luxury",
      title: "Everyday Luxury",
      summary:
        "Refined scents that feel elevated enough for black-tie nights yet approachable for daily rituals.",
      detail:
        "Authentic designer-inspired profiles and niche gems priced transparently so luxury fragrance becomes part of your everyday uniform.",
      icon: "gem",
    },
    {
      id: "nationwide-delivery",
      title: "Nationwide Delivery",
      summary:
        "Same-day Lagos dispatch and carefully cushioned parcel shipping to every state across Nigeria.",
      detail:
        "Each order is wrapped securely against heat and impact, with WhatsApp order tracking and personalized scent guidance whenever you need it.",
      icon: "truck",
    },
  ] as PhilosophyPillar[],
};

export const journeyBannerData = {
  image: "/images/banner/journey-banner.jpg",
  imageAlt: "Amber perfume bottle on a vintage tray with candles and eucalyptus",
  headlineLine1: "Scent That Moves",
  headlineLine2: "With Every Journey.",
  cta: {
    label: "Explore Combos",
    href: "/layering-combos",
  },
};

export const tiktokStripData = {
  heading: "Follow Us On TikTok",
  handle: "@scentsbynimi",
  profileUrl: "https://www.tiktok.com/@scentsbynimi",
  reels: [
    {
      id: "tt-1",
      title: "Sweet fruity combo for women",
      views: "",
      image: "/images/tiktok/tiktok-1.jpg",
      href: "https://www.tiktok.com/@scentsbynimi/video/7716975823365983506?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-2",
      title: "Scents by Nimi Feature 02",
      views: "",
      image: "/images/tiktok/tiktok-2.png",
      href: "https://www.tiktok.com/@scentsbynimi/video/7716828385489538322?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-3",
      title: "Scents by Nimi Feature 03",
      views: "",
      image: "/images/tiktok/tiktok-3.png",
      href: "https://www.tiktok.com/@scentsbynimi/video/7716610904770514183?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-4",
      title: "Scents by Nimi Feature 04",
      views: "",
      image: "/images/tiktok/tiktok-4.png",
      href: "https://www.tiktok.com/@scentsbynimi/photo/7717241376026496264?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-5",
      title: "Scents by Nimi Feature 05",
      views: "",
      image: "/images/tiktok/tiktok-5.png",
      href: "https://www.tiktok.com/@scentsbynimi/video/7716573114653609234?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-6",
      title: "Scents by Nimi Feature 06",
      views: "",
      image: "/images/tiktok/tiktok-6.png",
      href: "https://www.tiktok.com/@scentsbynimi/video/7712919852423466246?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-7",
      title: "Scents by Nimi Feature 07",
      views: "",
      image: "/images/tiktok/tiktok-7.png",
      href: "https://www.tiktok.com/@scentsbynimi/photo/7720972019059248392?is_from_webapp=1&sender_device=pc",
    },
    {
      id: "tt-8",
      title: "Mini Vlog",
      views: "",
      image: "/images/tiktok/tiktok-8.jpg",
      href: "https://www.tiktok.com/@scentsbynimi/video/7721417593113955602?is_from_webapp=1&sender_device=pc",
    },
  ] as TikTokReel[],
};

export const footerData = {
  tagline: "Timeless Scents, crafted with quiet luxury.",
  storeNote: "Lagos Online Store • Nationwide Delivery across Nigeria",
  videoSrc: "/images/footer/footer video.mp4",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Perfumes", href: "/perfumes" },
    { label: "Fragrance Oils", href: "/fragrance-oils" },
    { label: "Layering Combos", href: "/layering-combos" },
  ] as NavLink[],
};
