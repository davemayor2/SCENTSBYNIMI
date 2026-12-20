"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { CatalogProduct } from "@/data/perfumesData";
import type { CrossNavTile } from "@/components/catalog/CrossNavSection";
import { SafeImage } from "@/components/ui/SafeImage";
import { PillButton } from "@/components/ui/PillButton";
import { CatalogStaircaseGrid } from "@/components/catalog/CatalogStaircaseGrid";
import { CrossNavSection } from "@/components/catalog/CrossNavSection";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

export interface EditorialCollectionPageData {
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
  productsSection: {
    id: string;
    heading: string;
    products: CatalogProduct[];
  };
  crossNav: {
    eyebrow: string;
    heading: string;
    tiles: CrossNavTile[];
  };
}

interface EditorialCollectionViewProps {
  data: EditorialCollectionPageData;
}

/**
 * Reusable editorial collection layout shared by `/layering-combos` and `/new-arrivals`:
 * 1. Split Two-Column Hero (mount entrance)
 * 2. Editorial Intro Strip (divider + micro-label + statement)
 * 3. Scroll-Linked Diagonal Staircase Product Grid (ProductCard 12px radius + CardVideo)
 * 4. 3-Column Cross-Navigation Showcase ("More from SCENTS BY NIMI.")
 */
export function EditorialCollectionView({
  data,
}: EditorialCollectionViewProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { hero, editorial, productsSection, crossNav } = data;
  const heroHeadingId = `${productsSection.id}-hero-heading`;
  const gridHeadingId = `${productsSection.id}-heading`;

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. Split Two-Column Hero Section */}
      <section
        aria-labelledby={heroHeadingId}
        className="mx-auto w-full max-w-[1680px] px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-12 lg:pb-20 lg:pt-14"
      >
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eyebrow, H1, Copy, Pill CTA */}
          <div className="lg:col-span-6">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-dark-brown/65 sm:text-xs"
            >
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              id={heroHeadingId}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: LUXURY_EASE }}
              className="mt-3 font-display text-[clamp(3rem,6.4vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-dark-brown"
            >
              {hero.headingLine1}
              <br />
              {hero.headingLine2}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
              className="mt-5 max-w-[460px] text-sm leading-relaxed text-dark-brown/78 sm:mt-6 sm:text-[15px]"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-7 sm:mt-8"
            >
              <PillButton
                href={hero.ctaHref}
                label={hero.ctaLabel}
                variant="dark"
              />
            </motion.div>
          </div>

          {/* Right Column: Rounded Editorial Photo */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 1.03, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[12px] bg-[#E8DDD5] shadow-[0_20px_48px_rgba(51,30,17,0.1)] ring-1 ring-dark-brown/8">
              <SafeImage
                src={hero.image}
                alt={hero.imageAlt}
                priority
                placeholderLabel={`${hero.headingLine1} ${hero.headingLine2}`}
                placeholderVariant="warm"
                className="aspect-[4/3.4] w-full rounded-[inherit] sm:aspect-[4/3.2] lg:aspect-[4/3.3]"
                imgClassName="object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Editorial Intro Strip (Divider + Two-Column Split) */}
      <section
        aria-label={editorial.eyebrow}
        className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-12"
      >
        <div className="border-t border-dark-brown/15 py-10 sm:py-12 lg:py-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.72, ease: LUXURY_EASE }}
            className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start md:gap-8"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-dark-brown/65 sm:text-xs md:col-span-3 md:pt-2">
              {editorial.eyebrow}
            </p>
            <p className="font-display text-[clamp(1.55rem,2.9vw,2.45rem)] font-semibold leading-[1.22] text-dark-brown md:col-span-9">
              {editorial.statement}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Product Grid — Diagonal Staircase Scroll-Linked Rise */}
      <section
        id={productsSection.id}
        aria-labelledby={gridHeadingId}
        className="mx-auto w-full max-w-[1680px] scroll-mt-24 px-4 pb-32 pt-6 sm:px-6 sm:pb-40 sm:pt-8 lg:px-12 lg:pb-48 lg:pt-10"
      >
        <motion.h2
          id={gridHeadingId}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mb-8 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold leading-[1.08] text-pure-black sm:mb-10"
        >
          {productsSection.heading}
        </motion.h2>

        <CatalogStaircaseGrid products={productsSection.products} />
      </section>

      {/* 4. More from SCENTS BY NIMI. — 3-Column Cross-Navigation Grid */}
      <CrossNavSection
        eyebrow={crossNav.eyebrow}
        heading={crossNav.heading}
        tiles={crossNav.tiles}
      />
    </div>
  );
}
