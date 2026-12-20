"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { SafeImage } from "@/components/ui/SafeImage";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

export interface CrossNavTile {
  id: string;
  eyebrow: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
}

interface CrossNavSectionProps {
  eyebrow: string;
  heading: string;
  tiles: CrossNavTile[];
}

/**
 * Reusable 3-column "More from SCENTS BY NIMI." cross-navigation showcase
 * for category/collection pages (`/layering-combos`, `/new-arrivals`, etc.).
 */
export function CrossNavSection({
  eyebrow,
  heading,
  tiles,
}: CrossNavSectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="cross-nav-heading"
      className="mx-auto w-full max-w-[1680px] overflow-x-clip px-4 pb-20 pt-6 sm:px-6 sm:pb-24 lg:px-12 lg:pb-28"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="mb-7 sm:mb-9"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-dark-brown/65 sm:text-xs">
          {eyebrow}
        </p>
        <h2
          id="cross-nav-heading"
          className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold leading-[1.08] text-pure-black"
        >
          {heading}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {tiles.map((tile, idx) => (
          <motion.div
            key={tile.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{
              duration: 0.68,
              delay: idx * 0.08,
              ease: LUXURY_EASE,
            }}
            whileTap={{ scale: 0.985 }}
          >
            <Link
              href={tile.href}
              className="group relative block aspect-[4/3.6] w-full overflow-hidden rounded-[12px] bg-dark-brown ring-1 ring-dark-brown/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <SafeImage
                src={tile.image}
                alt={tile.imageAlt}
                placeholderLabel={tile.title}
                placeholderVariant="dark"
                className="h-full w-full rounded-[inherit]"
                imgClassName="object-cover transition-transform duration-500 ease-out md:group-hover:scale-[1.03]"
              />

              {/* Dark bottom gradient scrim for legible white text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-brown/90 via-dark-brown/28 to-transparent"
              />

              {/* Bottom-left label stack + bottom-right circular white badge with accent dot */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:p-6">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-pure-white/80 sm:text-[11px]">
                    {tile.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-pure-white sm:text-[26px]">
                    {tile.title}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pure-white shadow-md"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.45]" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
