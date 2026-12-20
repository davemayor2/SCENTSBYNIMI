import type { CatalogPageData } from "@/data/perfumesData";

/**
 * Fragrance Oils catalog data (`/fragrance-oils`).
 *
 * Swap product names, oil sizes/notes, prices, or `videoSrc` paths here as
 * final product shoots arrive. All 12 items use real lightweight clips from
 * `public/images/curated_essentials/`, rotated relative to `/perfumes` so
 * switching between tabs shows a fresh visual order with zero adjacent repeats.
 */
export const fragranceOilsPageData: CatalogPageData = {
  eyebrow: "ESSENCE • DROPPER & ROLL-ON OILS",
  heading: "Concentrated oils",
  description:
    "Pure, undiluted scent in its richest form. Designed to ground your daily layering routine or stand unmistakably on its own.",
  products: [
    /* ======================== ROW 1 (BESTSELLER, NEW, NEW, NEW) ======================== */
    {
      id: "oil-01",
      slug: "nimis-silk-oud-oil",
      name: "Nimi's Silk Oud Oil",
      subtitle: "Concentrated Perfume Oil • 15ml • Smoky Oud & Honeyed Musk",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/4,500 naira each.mp4",
    },
    {
      id: "oil-02",
      slug: "vanilla-cashmere",
      name: "Vanilla Cashmere",
      subtitle: "Roll-On Perfume Oil • 12ml • Whipped Vanilla & Soft Woods",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/5,500 naira each.mp4",
    },
    {
      id: "oil-03",
      slug: "white-musk-reserve",
      name: "White Musk Reserve",
      subtitle: "Concentrated Perfume Oil • 15ml • Clean Skin Musk & Iris",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/12,000 naira each.mp4",
    },
    {
      id: "oil-04",
      slug: "spiced-honey-elixir",
      name: "Spiced Honey Elixir",
      subtitle: "Dropper Perfume Oil • 15ml • Raw Amber Honey & Cinnamon",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/28,500 naira.mp4",
    },

    /* ======================== ROW 2 (BESTSELLER, BESTSELLER, BESTSELLER, NEW) ======================== */
    {
      id: "oil-05",
      slug: "amber-noir-oil",
      name: "Amber Noir Oil",
      subtitle: "Concentrated Perfume Oil • 15ml • Dark Resin & Benzoin",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/30,000 naira.mp4",
    },
    {
      id: "oil-06",
      slug: "toasted-praline",
      name: "Toasted Praline",
      subtitle: "Roll-On Perfume Oil • 12ml • Caramelized Hazelnut & Tonka",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/36,000 naira.mp4",
    },
    {
      id: "oil-07",
      slug: "velvet-peony-oil",
      name: "Velvet Peony Oil",
      subtitle: "Dropper Perfume Oil • 15ml • Blush Peony & Pink Pepper",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/50,000 naira.mp4",
    },
    {
      id: "oil-08",
      slug: "sandalwood-mist",
      name: "Sandalwood Mist",
      subtitle: "Concentrated Perfume Oil • 12ml • Mysore Sandalwood & Fig",
      priceNaira: "₦19,000.00",
      badge: "NEW",
      videoSrc: "/images/curated_essentials/88,000 naira.mp4",
    },

    /* ======================== ROW 3 (SIGNATURE, SIGNATURE, SIGNATURE, BESTSELLER) ======================== */
    {
      id: "oil-09",
      slug: "creme-de-vanille-oil",
      name: "Crème de Vanille Oil",
      subtitle: "Dropper Perfume Oil • 15ml • Madagascar Vanilla & Cream",
      priceNaira: "₦19,000.00",
      badge: "SIGNATURE",
      videoSrc: "/images/curated_essentials/12,000 naira each.mp4",
    },
    {
      id: "oil-10",
      slug: "smoked-rose-concentrate",
      name: "Smoked Rose Concentrate",
      subtitle: "Concentrated Perfume Oil • 15ml • Turkish Rose & Incense",
      priceNaira: "₦19,000.00",
      badge: "SIGNATURE",
      videoSrc: "/images/curated_essentials/28,500 naira.mp4",
    },
    {
      id: "oil-11",
      slug: "golden-fig-elixir",
      name: "Golden Fig Elixir",
      subtitle: "Roll-On Perfume Oil • 12ml • Ripe Black Fig & Warm Amber",
      priceNaira: "₦19,000.00",
      badge: "SIGNATURE",
      videoSrc: "/images/curated_essentials/4,500 naira each.mp4",
    },
    {
      id: "oil-12",
      slug: "cashmere-cedar-oil",
      name: "Cashmere Cedar Oil",
      subtitle: "Concentrated Perfume Oil • 15ml • Virginia Cedar & Musk",
      priceNaira: "₦19,000.00",
      badge: "BESTSELLER",
      videoSrc: "/images/curated_essentials/5,500 naira each.mp4",
    },
  ],
};
