import type { CatalogProduct } from "@/data/perfumesData";
import type { CrossNavTile } from "@/components/catalog/CrossNavSection";

export interface LayeringCombosPageData {
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  editorial: {
    eyebrow: string;
    statement: string;
  };
  combosSection: {
    heading: string;
    products: CatalogProduct[];
  };
  crossNav: {
    eyebrow: string;
    heading: string;
    tiles: CrossNavTile[];
  };
}

/**
 * Layering Combos page data (`/layering-combos`).
 *
 * All 8 combo cards use unique real videos from `public/images/curated_essentials/`
 * in an offset order distinct from `/perfumes` and `/fragrance-oils`.
 * Swap names, pairing notes, prices, or media paths here anytime.
 */
export const layeringCombosPageData: LayeringCombosPageData = {
  hero: {
    eyebrow: "THE LAYERING EDIT",
    headingLine1: "Pairings,",
    headingLine2: "Perfected.",
    description:
      "The foundation of a signature scent wardrobe. Discover expertly matched perfume oils and sprays designed to amplify projection, deepen warmth, and make layering effortless.",
    ctaLabel: "Shop All Combos",
    ctaHref: "#the-combos",
    image: "/images/products/midnight-fleur.jpg",
    imageAlt: "Matched luxury perfume duo bottles styled on dark woven linen",
  },
  editorial: {
    eyebrow: "ABOUT THE EDIT",
    statement:
      "From warm vanilla bases to crisp floral mists, each duo is thoughtfully balanced to create a custom scent trail that lasts all day.",
  },
  combosSection: {
    heading: "The Combos",
    products: [
      /* ======================== ROW 1 (NEW, BESTSELLER, BESTSELLER, NEW) ======================== */
      {
        id: "combo-01",
        slug: "golden-hour-duo",
        name: "Golden Hour Duo",
        subtitle: "Layering Combo • Whipped Vanilla Oil + Orange Blossom EDP",
        priceNaira: "₦19,000.00",
        badge: "NEW",
        videoSrc: "/images/curated_essentials/36,000 naira.mp4",
      },
      {
        id: "combo-02",
        slug: "the-velvet-oud-set",
        name: "The Velvet Oud Set",
        subtitle: "Layering Combo • Silk Oud Oil + Velvet Amber Elixir",
        priceNaira: "₦19,000.00",
        badge: "BESTSELLER",
        videoSrc: "/images/curated_essentials/28,500 naira.mp4",
      },
      {
        id: "combo-03",
        slug: "the-clean-skin-edit",
        name: "The Clean Skin Edit",
        subtitle: "Layering Combo • White Musk Oil + Crisp Neroli Mist",
        priceNaira: "₦19,000.00",
        badge: "BESTSELLER",
        videoSrc: "/images/curated_essentials/50,000 naira.mp4",
      },
      {
        id: "combo-04",
        slug: "midnight-saffron-set",
        name: "Midnight Saffron Set",
        subtitle: "Layering Combo • Amber Noir Oil + Saffron Suede EDP",
        priceNaira: "₦19,000.00",
        badge: "NEW",
        videoSrc: "/images/curated_essentials/12,000 naira each.mp4",
      },

      /* ======================== ROW 2 (SIGNATURE, SIGNATURE, SIGNATURE, SIGNATURE) ======================== */
      {
        id: "combo-05",
        slug: "amber-vanilla-ritual",
        name: "Amber Vanilla Ritual",
        subtitle: "Layering Combo • Crème de Vanille Oil + Smoked Amber EDP",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/88,000 naira.mp4",
      },
      {
        id: "combo-06",
        slug: "rose-and-musk-pairing",
        name: "Rose & Musk Pairing",
        subtitle: "Layering Combo • Velvet Peony Oil + Midnight Rose Extrait",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/5,500 naira each.mp4",
      },
      {
        id: "combo-07",
        slug: "santal-silk-duo",
        name: "Santal Silk Duo",
        subtitle: "Layering Combo • Sandalwood Oil + Santal Silk EDP",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/30,000 naira.mp4",
      },
      {
        id: "combo-08",
        slug: "spiced-honey-combo",
        name: "Spiced Honey Combo",
        subtitle: "Layering Combo • Spiced Honey Oil + Golden Nectar Extrait",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/4,500 naira each.mp4",
      },
    ],
  },
  crossNav: {
    eyebrow: "KEEP EXPLORING",
    heading: "More from SCENTS BY NIMI.",
    tiles: [
      {
        id: "explore-perfumes",
        eyebrow: "EAU DE PARFUM & EXTRAITS",
        title: "Fine Perfumes",
        href: "/perfumes",
        image: "/images/categories/section-bg.jpg",
        imageAlt: "Warm amber glass luxury perfume bottles arranged in soft light",
      },
      {
        id: "explore-oils",
        eyebrow: "PURE & ALCOHOL-FREE",
        title: "Fragrance Oils",
        href: "/fragrance-oils",
        image: "/images/products/silk-oud-oil.jpg",
        imageAlt: "Concentrated perfume oil poured from a glass dropper onto skin",
      },
      {
        id: "explore-new-arrivals",
        eyebrow: "JUST LANDED THIS SEASON",
        title: "New Arrivals",
        href: "/new-arrivals",
        image: "/images/categories/new-arrivals.jpg",
        imageAlt: "Golden perfume flacon framed in warm botanical afternoon shadows",
      },
    ],
  },
};
