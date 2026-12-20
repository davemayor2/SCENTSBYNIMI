"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { CatalogPageData } from "@/data/perfumesData";
import { CatalogStaircaseGrid } from "@/components/catalog/CatalogStaircaseGrid";
import { LUXURY_EASE } from "@/lib/motion";

interface CatalogGridProps {
  data: CatalogPageData;
}

export function CatalogGrid({ data }: CatalogGridProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="catalog-heading"
      className="mx-auto w-full max-w-[1680px] overflow-x-clip px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-12 lg:pb-28 lg:pt-16"
    >
      {/* Split Editorial Page Header (mount entrance animation) */}
      <header className="mb-12 sm:mb-14 lg:mb-16">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-[11px] font-medium uppercase tracking-[0.14em] text-dark-brown/65 sm:text-xs"
        >
          {data.eyebrow}
        </motion.p>

        <div className="mt-2.5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-10">
          <motion.h1
            id="catalog-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.65rem,5.4vw,4.45rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-dark-brown"
          >
            {data.heading}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
            className="max-w-[400px] text-sm leading-relaxed text-dark-brown/75 sm:text-[15px] lg:pb-1 lg:text-right"
          >
            {data.description}
          </motion.p>
        </div>
      </header>

      {/* Responsive Bottom-to-Top Wipe Reveal Product Grid */}
      <CatalogStaircaseGrid products={data.products} revealFirstRowOnMount />
    </section>
  );
}
