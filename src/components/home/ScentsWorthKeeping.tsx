"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { scentsWorthKeepingData } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { PillButton } from "@/components/ui/PillButton";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

export function ScentsWorthKeeping() {
  return (
    <section
      aria-labelledby="scents-worth-keeping-heading"
      className="relative w-full overflow-hidden bg-dark-brown py-16 sm:py-20 lg:py-24"
    >
      {/* Blurred Moody Background Layer */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <SafeImage
          src={scentsWorthKeepingData.backgroundImage}
          alt={scentsWorthKeepingData.backgroundAlt}
          placeholderVariant="dark"
          className="h-full w-full"
          imgClassName="scale-110 object-cover blur-[10px] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-brown/78 via-dark-brown/60 to-dark-brown/86" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1680px] px-3 sm:px-4 lg:px-5">
        {/* Top Split Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <motion.h2
            id="scents-worth-keeping-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] font-semibold leading-[1.06] text-pure-white"
          >
            {scentsWorthKeepingData.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="max-w-[400px] text-sm leading-relaxed text-pure-white/75 sm:text-[15px] md:text-right"
          >
            {scentsWorthKeepingData.description}
          </motion.p>
        </div>

        {/* 3-Column Asymmetric Editorial Category Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-[1fr_auto] lg:gap-7">
          {scentsWorthKeepingData.categories.map((category, idx) => {
            const isCenter = Boolean(category.featuredCenter);
            const gridPlacement =
              idx === 0
                ? "md:col-start-1 md:row-start-1 md:row-span-2"
                : idx === 1
                  ? "md:col-start-2 md:row-start-1"
                  : "md:col-start-3 md:row-start-1 md:row-span-2";

            const heightClasses = isCenter
              ? "aspect-[4/3.3] md:aspect-auto md:min-h-[340px] lg:min-h-[385px]"
              : "aspect-[4/3.6] md:aspect-auto md:min-h-[425px] lg:min-h-[470px]";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.1,
                  ease: LUXURY_EASE,
                }}
                whileTap={{ scale: 0.98 }}
                className={gridPlacement}
              >
                <Link
                  href={category.href}
                  className={`group relative block h-full w-full overflow-hidden rounded-[12px] ring-1 ring-pure-white/12 ${heightClasses}`}
                >
                  <SafeImage
                    src={category.image}
                    alt={category.title}
                    placeholderLabel={category.title}
                    placeholderVariant="dark"
                    className="h-full w-full"
                    imgClassName="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />

                  {/* Rich bottom gradient scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-brown/92 via-dark-brown/25 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {/* Bottom label + circular white arrow icon */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 lg:p-6">
                    <div>
                      <h3 className="font-display text-xl font-semibold leading-tight text-pure-white sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs text-pure-white/70 sm:text-[13px]">
                        {category.subtitle}
                      </p>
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
            );
          })}

          {/* Centered White Pill CTA aligned beneath middle card on desktop, below cards on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.2, ease: LUXURY_EASE }}
            className="flex items-end justify-center pt-2 md:col-start-2 md:row-start-2 md:pt-1"
          >
            <PillButton
              href={scentsWorthKeepingData.cta.href}
              label={scentsWorthKeepingData.cta.label}
              variant="white"
              fullWidth
              centerLabel
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
