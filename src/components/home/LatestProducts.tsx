"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { latestProductsData, type ProductItem } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { StaircaseCard } from "@/components/ui/StaircaseCard";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

function useIsDesktopGrid(): boolean {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function chunkIntoRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

function ProductStaircaseRow({
  products,
  isDesktop,
}: {
  products: ProductItem[];
  isDesktop: boolean;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.14 });

  return (
    <div
      ref={rowRef}
      className="relative grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4"
    >
      {products.map((product, colIndex) => (
        <StaircaseCard
          key={product.id}
          colIndex={colIndex}
          revealed={inView}
          isMobile={!isDesktop}
        >
          <motion.article whileTap={{ scale: 0.985 }} className="group">
            <Link
              href={product.href}
              className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {/* Tall 3:4 Image Container (locked strictly to 12px radius across all viewports) */}
              <div className="relative overflow-hidden rounded-[12px] bg-[#EAE0D8] ring-1 ring-dark-brown/8">
                <SafeImage
                  src={product.image}
                  alt={`${product.name} — ${product.notes}`}
                  placeholderLabel={product.name}
                  placeholderSublabel={product.priceNaira}
                  placeholderVariant="warm"
                  className="aspect-[3/4] w-full rounded-[inherit]"
                  imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                {product.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-dark-brown backdrop-blur-sm sm:text-[11px]">
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Product Details (rises as one solid unit with image) */}
              <div className="mt-3.5 px-0.5">
                <h3 className="text-sm font-semibold leading-snug text-pure-black transition-colors duration-200 group-hover:text-accent sm:text-base">
                  {product.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-dark-brown/65 sm:text-[13px]">
                  {product.notes}
                </p>
                <p className="mt-2 text-sm font-semibold tabular-nums text-dark-brown sm:text-[15px]">
                  {product.priceNaira}
                </p>
              </div>
            </Link>
          </motion.article>
        </StaircaseCard>
      ))}
    </div>
  );
}

export function LatestProducts() {
  const isDesktop = useIsDesktopGrid();

  const rows = useMemo(
    () => chunkIntoRows(latestProductsData.products, isDesktop ? 4 : 2),
    [isDesktop]
  );

  return (
    <section
      aria-labelledby="latest-products-heading"
      className="mx-auto max-w-[1680px] overflow-x-clip px-3 pb-24 pt-16 sm:px-4 sm:pb-28 sm:pt-20 lg:px-5 lg:pb-36 lg:pt-24"
    >
      {/* Split Header */}
      <div className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
        <motion.h2
          id="latest-products-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="font-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-semibold leading-[1.08] text-pure-black"
        >
          {latestProductsData.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
          className="max-w-[360px] text-sm leading-relaxed text-dark-brown/75 sm:text-[15px] md:text-right"
        >
          {latestProductsData.intro}
        </motion.p>
      </div>

      {/* Vauren Diagonal Staircase Product Rows */}
      <div className="space-y-8 sm:space-y-10 lg:space-y-12">
        {rows.map((rowProducts, rowIndex) => (
          <ProductStaircaseRow
            key={`row-${rowIndex}-${rowProducts[0]?.id ?? rowIndex}`}
            products={rowProducts}
            isDesktop={isDesktop}
          />
        ))}
      </div>
    </section>
  );
}
