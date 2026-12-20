"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { CatalogProduct } from "@/data/perfumesData";
import { CardVideo } from "@/components/catalog/CardVideo";

interface ProductCardProps {
  product: CatalogProduct;
}

/**
 * Reusable portrait product card for Scents by Nimi catalog pages
 * (Perfumes, Fragrance Oils, Layering Combos, New Arrivals, Related Products).
 * Badge, looping video, title, notes, and Naira price live together inside one
 * solid unit linking cleanly to `/products/${product.slug}`.
 */
export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article whileTap={{ scale: 0.985 }} className="group">
      <Link
        href={`/products/${product.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Tall 3:4 Portrait Media Container (locked strictly to 12px radius across all viewports) */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[12px] bg-[#D8D8D8] ring-1 ring-dark-brown/8">
          <div className="h-full w-full overflow-hidden rounded-[inherit] transition-transform duration-500 ease-out md:group-hover:scale-[1.03]">
            <CardVideo
              src={product.videoSrc}
              poster={product.posterSrc}
              label={`${product.name} — ${product.subtitle}`}
            />
          </div>

          {/* Top-Left Crisp Pill Badge */}
          <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-full bg-pure-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-dark-brown backdrop-blur-sm sm:left-3 sm:top-3">
            {product.badge}
          </span>
        </div>

        {/* Product Details */}
        <div className="mt-3 px-0.5 sm:mt-3.5">
          <h3 className="text-sm font-semibold leading-snug text-pure-black transition-colors duration-200 group-hover:text-accent sm:text-[15px]">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-dark-brown/65 sm:text-[13px]">
            {product.subtitle}
          </p>
          <p className="mt-1.5 text-xs font-semibold tabular-nums text-dark-brown sm:mt-2 sm:text-sm">
            {product.priceNaira}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
