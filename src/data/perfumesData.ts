export type CatalogBadge = "BESTSELLER" | "NEW" | "SIGNATURE";

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  /** Concentration + concise scent notes (e.g. "Eau de Parfum • Warm & Woody") */
  subtitle: string;
  priceNaira: string;
  badge: CatalogBadge;
  /** Real local video path under `public/` */
  videoSrc: string;
  posterSrc?: string;
}

export interface CatalogPageData {
  eyebrow: string;
  heading: string;
  description: string;
  products: CatalogProduct[];
}

/**
 * Perfumes catalog data (`/perfumes`).
 *
 * Swap product names, scent notes, prices, or `videoSrc` paths right here as
 * final photography/videos are added. All 12 items currently cycle through the
 * 8 lightweight perfume videos discovered in `public/images/curated_essentials/`
 * with zero adjacent duplicates across rows or columns.
 */
export const perfumesPageData: CatalogPageData = {
  eyebrow: "SHOP • EAU DE PARFUM & EXTRAITS",
  heading: "Fine fragrances",
  description:
    "Crafted to be worn solo or layered effortlessly—discover rich, distinctive scents built to linger from morning to night.",
  products: [
    /* ======================== ROW 1 (BESTSELLER, NEW, NEW, NEW) ======================== */
    {
      id: "perfume-01",
      slug: "velvet-amber-elixir",
      name: "Velvet Amber Elixir",
      subtitle: "Eau de Parfum • Warm Amber & Cashmere Wood",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/88,000 naira.mp4",
    },
    {
      id: "perfume-02",
      slug: "santal-silk",
      name: "Santal Silk",
      subtitle: "Eau de Parfum • Creamy Sandalwood & Cardamom",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/50,000 naira.mp4",
    },
    {
      id: "perfume-03",
      slug: "golden-nectar",
      name: "Golden Nectar",
      subtitle: "Extrait de Parfum • Spiced Honey & Orange Blossom",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/36,000 naira.mp4",
    },
    {
      id: "perfume-04",
      slug: "midnight-fleur",
      name: "Midnight Fleur",
      subtitle: "Extrait de Parfum • Floral & Sensual Jasmine",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/30,000 naira.mp4",
    },

    /* ======================== ROW 2 (BESTSELLER, BESTSELLER, BESTSELLER, NEW) ======================== */
    {
      id: "perfume-05",
      slug: "amber-fig-cedar",
      name: "Amber Fig & Cedar",
      subtitle: "Eau de Parfum • Sun-Warmed Fig & Atlas Cedar",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/28,500 naira.mp4",
    },
    {
      id: "perfume-06",
      slug: "midnight-rose",
      name: "Midnight Rose",
      subtitle: "Extrait de Parfum • Velvet Rose & Dark Plum",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/12,000 naira each.mp4",
    },
    {
      id: "perfume-07",
      slug: "saffron-suede",
      name: "Saffron Suede",
      subtitle: "Eau de Parfum • Soft Leather & Golden Saffron",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/5,500 naira each.mp4",
    },
    {
      id: "perfume-08",
      slug: "citrus-bloom-extrait",
      name: "Citrus Bloom Extrait",
      subtitle: "Extrait de Parfum • Bergamot Zest & White Musk",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/4,500 naira each.mp4",
    },

    /* ======================== ROW 3 (SIGNATURE, SIGNATURE, SIGNATURE, BESTSELLER) ======================== */
    {
      id: "perfume-09",
      slug: "oud-and-cashmere",
      name: "Oud & Cashmere",
      subtitle: "Extrait de Parfum • Smoky Agarwood & Vanilla Bean",
      priceNaira: "₦19,000.00",
      badge: "SIGNATURE",
      videoSrc: "/images/curated_essentials/36,000 naira.mp4",
    },
    {
      id: "perfume-10",
      slug: "vanilla-smoke",
      name: "Vanilla Smoke",
      subtitle: "Eau de Parfum • Toasted Tonka & Smoked Resin",
      priceNaira: "₦19,000.00",
      badge: "SIGNATURE",
      videoSrc: "/images/curated_essentials/88,000 naira.mp4",
    },
    {
      id: "perfume-11",
      slug: "white-neroli-mist",
      name: "White Neroli Mist",
      subtitle: "Eau de Parfum • Crisp Neroli & Clean Skin Musk",
      priceNaira: "₦19,000.00",
      badge: "SIGNATURE",
      videoSrc: "/images/curated_essentials/30,000 naira.mp4",
    },
    {
      id: "perfume-12",
      slug: "lagos-dusk-reserve",
      name: "Lagos Dusk Reserve",
      subtitle: "Extrait de Parfum • Spiced Amber & Sandalwood",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/50,000 naira.mp4",
    },
  ],
};
