import type { EditorialCollectionPageData } from "@/components/catalog/EditorialCollectionView";

/**
 * New Arrivals page data (`/new-arrivals`).
 *
 * All 8 mixed new-arrival items (perfumes, concentrated oils, and layering combos)
 * use unique real videos from `public/images/curated_essentials/` in a rotated
 * order distinct from `/perfumes`, `/fragrance-oils`, and `/layering-combos`.
 * Swap names, notes, prices, or media paths here anytime.
 */
export const newArrivalsPageData: EditorialCollectionPageData = {
  hero: {
    eyebrow: "JUST LANDED",
    headingLine1: "New Notes,",
    headingLine2: "Now Here.",
    description:
      "Fresh off the shelf and curated for the season. Discover our latest luxury perfumes, concentrated oils, and limited-edition blends crafted to leave a lasting impression.",
    ctaLabel: "Shop New Arrivals",
    ctaHref: "#the-latest",
    image: "/images/categories/new-arrivals.jpg",
    imageAlt:
      "Sunlit golden perfume bottle framed in warm botanical afternoon shadows",
  },
  editorial: {
    eyebrow: "ABOUT THE DROP",
    statement:
      "Each new release is handpicked for depth, projection, and wearability—bringing fresh signatures to your everyday fragrance wardrobe.",
  },
  productsSection: {
    id: "the-latest",
    heading: "The Latest",
    products: [
      /* ======================== ROW 1 (NEW, BESTSELLER, BESTSELLER, NEW) ======================== */
      {
        id: "arrival-01",
        slug: "amber-fig-and-cedar",
        name: "Amber Fig & Cedar",
        subtitle: "Eau de Parfum • Green Fig, Amber & Cedar",
        priceNaira: "₦19,000.00",
        badge: "NEW",
        videoSrc: "/images/curated_essentials/30,000 naira.mp4",
      },
      {
        id: "arrival-02",
        slug: "creme-de-vanille-oil",
        name: "Crème de Vanille Oil",
        subtitle: "Concentrated Perfume Oil • Whipped Vanilla & Musk",
        priceNaira: "₦19,000.00",
        badge: "BESTSELLER",
        videoSrc: "/images/curated_essentials/88,000 naira.mp4",
      },
      {
        id: "arrival-03",
        slug: "midnight-saffron-set",
        name: "Midnight Saffron Set",
        subtitle: "Layering Combo • Saffron Oud Oil & Smoky Floral Spray",
        priceNaira: "₦19,000.00",
        badge: "BESTSELLER",
        videoSrc: "/images/curated_essentials/4,500 naira each.mp4",
      },
      {
        id: "arrival-04",
        slug: "velvet-peony-extrait",
        name: "Velvet Peony Extrait",
        subtitle: "Extrait de Parfum • Pink Peony, Lychee & Suede",
        priceNaira: "₦19,000.00",
        badge: "NEW",
        videoSrc: "/images/curated_essentials/5,500 naira each.mp4",
      },

      /* ======================== ROW 2 (SIGNATURE, SIGNATURE, SIGNATURE, SIGNATURE) ======================== */
      {
        id: "arrival-05",
        slug: "oud-royale-mist",
        name: "Oud Royale Mist",
        subtitle: "Eau de Parfum • Aged Oud, Rose & Cardamom",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/50,000 naira.mp4",
      },
      {
        id: "arrival-06",
        slug: "spiced-tonka-oil",
        name: "Spiced Tonka Oil",
        subtitle: "Concentrated Perfume Oil • Tonka Bean, Cinnamon & Honey",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/36,000 naira.mp4",
      },
      {
        id: "arrival-07",
        slug: "cashmere-dusk-duo",
        name: "Cashmere Dusk Duo",
        subtitle: "Layering Combo • White Musk Oil & Iris Amber Spray",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/12,000 naira each.mp4",
      },
      {
        id: "arrival-08",
        slug: "santal-blanc",
        name: "Santal Blanc",
        subtitle: "Eau de Parfum • Creamy Sandalwood, Fig & White Tea",
        priceNaira: "₦19,000.00",
        badge: "SIGNATURE",
        videoSrc: "/images/curated_essentials/28,500 naira.mp4",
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
        id: "explore-combos",
        eyebrow: "PAIRED FOR LONGEVITY",
        title: "Layering Combos",
        href: "/layering-combos",
        image: "/images/products/midnight-fleur.jpg",
        imageAlt: "Matched luxury perfume duo bottles styled on dark woven linen",
      },
    ],
  },
};
