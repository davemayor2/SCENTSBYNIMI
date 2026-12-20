import {
  perfumesPageData,
  type CatalogBadge,
  type CatalogProduct,
} from "@/data/perfumesData";
import { fragranceOilsPageData } from "@/data/fragranceOilsData";
import { layeringCombosPageData } from "@/data/layeringCombosData";
import { newArrivalsPageData } from "@/data/newArrivalsData";

export type ProductCategoryKey =
  | "perfumes"
  | "fragrance-oils"
  | "layering-combos"
  | "new-arrivals";

export interface ProductSizeOption {
  label: string;
  price: number;
}

export interface ProductDetailRecord extends CatalogProduct {
  categoryKey: ProductCategoryKey;
  categoryLabel: string;
  categoryHref: string;
  tagline: string;
  description: string;
  scentProfile: string[];
  sizeOptions: ProductSizeOption[];
  defaultSizeIndex: number;
  details: string[];
  imageSrc?: string;
}

interface CustomProductEnrichment {
  tagline?: string;
  description?: string;
  scentProfile?: string[];
  sizeOptions?: ProductSizeOption[];
  defaultSizeIndex?: number;
  details?: string[];
  imageSrc?: string;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const CATEGORY_META: Record<
  ProductCategoryKey,
  { label: string; href: string }
> = {
  perfumes: { label: "Perfumes", href: "/perfumes" },
  "fragrance-oils": { label: "Fragrance Oils", href: "/fragrance-oils" },
  "layering-combos": { label: "Layering Combos", href: "/layering-combos" },
  "new-arrivals": { label: "New Arrivals", href: "/new-arrivals" },
};

const DEFAULT_SIZE_OPTIONS: Record<
  ProductCategoryKey,
  { options: ProductSizeOption[]; defaultIndex: number }
> = {
  perfumes: {
    options: [
      { label: "30ml", price: 19000 },
      { label: "50ml", price: 28500 },
      { label: "100ml", price: 44000 },
    ],
    defaultIndex: 0,
  },
  "fragrance-oils": {
    options: [
      { label: "6ml", price: 12000 },
      { label: "12ml", price: 19000 },
      { label: "15ml", price: 24500 },
    ],
    defaultIndex: 1,
  },
  "layering-combos": {
    options: [
      { label: "Standard Duo", price: 19000 },
      { label: "Deluxe Set", price: 34000 },
    ],
    defaultIndex: 0,
  },
  "new-arrivals": {
    options: [
      { label: "30ml", price: 19000 },
      { label: "50ml", price: 28500 },
      { label: "100ml", price: 44000 },
    ],
    defaultIndex: 0,
  },
};

/** Optional rich overrides for signature products (others fall back cleanly). */
const CUSTOM_ENRICHMENTS: Record<string, CustomProductEnrichment> = {
  "velvet-amber-elixir": {
    tagline: "Warm amber & cashmere resin, crafted to linger.",
    description:
      "An enveloping Eau de Parfum built around molten amber, toasted vanilla bean, and smooth cashmere wood. Tested for Lagos warmth so its golden trail stays refined and unmistakable from morning through midnight.",
    scentProfile: ["Warm Amber", "Toasted Vanilla", "Cashmere Wood", "Soft Musk"],
    imageSrc: "/images/products/velvet-amber-elixir.jpg",
    details: [
      "Concentration: Eau de Parfum (22% aromatic oil blend)",
      "Notes: Golden amber resin, Madagascar vanilla bean, cashmere wood",
      "Longevity: 10–12 hours on skin, 24+ hours on fabric",
      "Layering Tip: Pair over Nimi's Silk Oud Oil or Vanilla Cashmere for deeper evening projection",
    ],
  },
  "nimis-silk-oud-oil": {
    tagline: "Pure smoked agarwood softened with honeyed skin musk.",
    description:
      "Our signature alcohol-free concentrated perfume oil melts directly into warm pulse points for an intimate, magnetic aura. Wear solo for understated luxury or as the anchor layer beneath your favourite Eau de Parfum.",
    scentProfile: ["Smoky Oud", "Spiced Saffron", "Honeyed Musk"],
    imageSrc: "/images/products/silk-oud-oil.jpg",
    details: [
      "Concentration: 100% Alcohol-Free Concentrated Perfume Oil",
      "Notes: Smooth agarwood, saffron threads, warm honeyed skin musk",
      "Longevity: 12–16 hours close-to-skin & radiant sillage",
      "Layering Tip: Dab behind ears and wrists before misting Velvet Amber Elixir",
    ],
  },
  "golden-hour-duo": {
    tagline: "Sunlit orange blossom anchored by whipped vanilla warmth.",
    description:
      "A pre-balanced oil-and-spray pairing curated to capture effortless Lagos golden-hour radiance. The silky vanilla oil locks fragrance onto skin while the bright citrus-floral spray projects a luminous, compliment-drawing trail.",
    scentProfile: ["Orange Blossom", "Whipped Vanilla", "Warm Amber", "White Musk"],
    imageSrc: "/images/products/golden-hour-duo.jpg",
    details: [
      "Includes: Matching Concentrated Perfume Oil + Eau de Parfum Spray",
      "Notes: Neroli petals, orange blossom, whipped vanilla, soft musk",
      "Longevity: 12+ hours layered projection without fading",
      "Application: Apply the oil to damp skin first, then mist the EDP across collarbones",
    ],
  },
  "midnight-fleur": {
    tagline: "Dark berries and night-blooming jasmine over velvet sandalwood.",
    description:
      "Sensual, poised, and unforgettable after dusk. Midnight Fleur opens with juicy blackcurrant before unfurling into creamy white florals resting on a deeply smooth sandalwood and amber base.",
    scentProfile: ["Blackcurrant", "Night Jasmine", "Creamy Sandalwood"],
    imageSrc: "/images/products/midnight-fleur.jpg",
    details: [
      "Concentration: Extrait de Parfum (high-intensity blend)",
      "Notes: Crushed blackcurrant, night-blooming jasmine, Mysore sandalwood",
      "Longevity: 12–14 hours on skin with graceful evening trail",
      "Layering Tip: Layer over White Musk Reserve Oil for a softer daytime wear",
    ],
  },
};

function parseScentProfileFromSubtitle(subtitle: string): string[] {
  const parts = subtitle.split("•").map((s) => s.trim());
  const notesSegment = parts[parts.length - 1] ?? subtitle;
  const keywords = notesSegment
    .split(/,|&|\+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return keywords.length >= 2
    ? keywords.slice(0, 4)
    : ["Warm Amber", "Soft Woods", "Skin Musk"];
}

function inferSizeConfig(
  categoryKey: ProductCategoryKey,
  subtitle: string
): { options: ProductSizeOption[]; defaultIndex: number } {
  if (categoryKey === "new-arrivals") {
    const lower = subtitle.toLowerCase();
    if (lower.includes("oil")) return DEFAULT_SIZE_OPTIONS["fragrance-oils"];
    if (lower.includes("combo") || lower.includes("duo") || lower.includes("set")) {
      return DEFAULT_SIZE_OPTIONS["layering-combos"];
    }
  }
  return DEFAULT_SIZE_OPTIONS[categoryKey];
}

function buildFallbackDetails(
  categoryKey: ProductCategoryKey,
  subtitle: string,
  scentProfile: string[]
): string[] {
  const notesSummary = scentProfile.join(", ");
  const lower = subtitle.toLowerCase();

  if (categoryKey === "fragrance-oils" || lower.includes("perfume oil")) {
    return [
      "Concentration: Pure, alcohol-free concentrated fragrance oil",
      `Scent Profile: ${notesSummary}`,
      "Longevity: 10–14 hours on pulse points in warm weather",
      "Layering Tip: Apply to wrists and neck before misting your signature spray",
    ];
  }

  if (categoryKey === "layering-combos" || lower.includes("layering combo")) {
    return [
      "Format: Curated Oil + Eau de Parfum pairing balanced to wear together",
      `Scent Profile: ${notesSummary}`,
      "Longevity: 12–16 hours layered projection and depth",
      "Layering Tip: Dab the oil onto moisturized pulse points, then mist spray lightly on top",
    ];
  }

  return [
    `Concentration: ${lower.includes("extrait") ? "Extrait de Parfum" : "Eau de Parfum"} curated for lasting sillage`,
    `Scent Profile: ${notesSummary}`,
    "Longevity: 8–12 hours on skin and lingers on clothing",
    "Layering Tip: Anchor over Vanilla Cashmere or White Musk Reserve Oil for added warmth",
  ];
}

function enrichProduct(
  product: CatalogProduct,
  categoryKey: ProductCategoryKey
): ProductDetailRecord {
  const meta = CATEGORY_META[categoryKey];
  const custom = CUSTOM_ENRICHMENTS[product.slug];
  const scentProfile =
    custom?.scentProfile ?? parseScentProfileFromSubtitle(product.subtitle);
  const sizeConfig = custom?.sizeOptions
    ? {
        options: custom.sizeOptions,
        defaultIndex: custom.defaultSizeIndex ?? 0,
      }
    : inferSizeConfig(categoryKey, product.subtitle);

  const tagline =
    custom?.tagline ??
    `${scentProfile.slice(0, 2).join(" & ")}, crafted to linger effortlessly.`;

  const description =
    custom?.description ??
    `${product.name} blends ${scentProfile.join(", ").toLowerCase()} into a polished, skin-loving signature. Curated in Lagos for impressive staying power—equally captivating worn solo or paired in a custom layering ritual.`;

  const details =
    custom?.details ??
    buildFallbackDetails(categoryKey, product.subtitle, scentProfile);

  return {
    ...product,
    categoryKey,
    categoryLabel: meta.label,
    categoryHref: meta.href,
    tagline,
    description,
    scentProfile,
    sizeOptions: sizeConfig.options,
    defaultSizeIndex: sizeConfig.defaultIndex,
    details,
    imageSrc: custom?.imageSrc,
  };
}

/**
 * Unified, deduplicated catalog of every product across Perfumes, Fragrance Oils,
 * Layering Combos, and New Arrivals. Canonical slugs map to their primary category.
 */
const ALL_PRODUCTS: ProductDetailRecord[] = (() => {
  const seen = new Set<string>();
  const combined: ProductDetailRecord[] = [];

  const sources: Array<{
    key: ProductCategoryKey;
    items: CatalogProduct[];
  }> = [
    { key: "perfumes", items: perfumesPageData.products },
    { key: "fragrance-oils", items: fragranceOilsPageData.products },
    { key: "layering-combos", items: layeringCombosPageData.combosSection.products },
    { key: "new-arrivals", items: newArrivalsPageData.productsSection.products },
  ];

  for (const source of sources) {
    for (const item of source.items) {
      if (seen.has(item.slug)) continue;
      seen.add(item.slug);
      combined.push(enrichProduct(item, source.key));
    }
  }

  return combined;
})();

export function getAllProducts(): ProductDetailRecord[] {
  return ALL_PRODUCTS;
}

export function getProductBySlug(slug: string): ProductDetailRecord | undefined {
  return ALL_PRODUCTS.find((item) => item.slug === slug);
}

/**
 * Returns 4 related catalog products excluding the current product, prioritizing
 * complementary pairings across categories (e.g. an oil + combo + sibling scents).
 */
export function getRelatedProducts(
  current: ProductDetailRecord,
  count = 4
): CatalogProduct[] {
  const others = ALL_PRODUCTS.filter((p) => p.slug !== current.slug);
  const complementary = others.filter(
    (p) => p.categoryKey !== current.categoryKey
  );
  const sameCategory = others.filter(
    (p) => p.categoryKey === current.categoryKey
  );

  // Pick 2 complementary items (from different categories when possible) + 2 from same category
  const picked: ProductDetailRecord[] = [];
  const usedSlugs = new Set<string>();
  const usedVideos = new Set<string>([current.videoSrc]);

  const tryAdd = (pool: ProductDetailRecord[], limit: number) => {
    let added = 0;
    for (const candidate of pool) {
      if (picked.length >= count || added >= limit) break;
      if (usedSlugs.has(candidate.slug) || usedVideos.has(candidate.videoSrc)) {
        continue;
      }
      picked.push(candidate);
      usedSlugs.add(candidate.slug);
      usedVideos.add(candidate.videoSrc);
      added++;
    }
  };

  tryAdd(complementary, 2);
  tryAdd(sameCategory, 2);
  tryAdd(others, count - picked.length);

  // Final fallback without video uniqueness constraint if catalog is ever smaller
  for (const candidate of others) {
    if (picked.length >= count) break;
    if (!usedSlugs.has(candidate.slug)) {
      picked.push(candidate);
      usedSlugs.add(candidate.slug);
    }
  }

  return picked.map(
    ({ id, slug, name, subtitle, priceNaira, badge, videoSrc, posterSrc }) => ({
      id,
      slug,
      name,
      subtitle,
      priceNaira,
      badge: badge as CatalogBadge,
      videoSrc,
      posterSrc,
    })
  );
}
