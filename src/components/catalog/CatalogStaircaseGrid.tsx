"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "motion/react";
import type { CatalogProduct } from "@/data/perfumesData";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductWipeCard } from "@/components/catalog/ProductWipeCard";

function useColumnCount(): 2 | 3 | 4 {
  const [cols, setCols] = useState<2 | 3 | 4>(4);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 768px)");

    const update = () => {
      if (mqDesktop.matches) setCols(4);
      else if (mqTablet.matches) setCols(3);
      else setCols(2);
    };

    update();
    mqDesktop.addEventListener("change", update);
    mqTablet.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqTablet.removeEventListener("change", update);
    };
  }, []);

  return cols;
}

function chunkRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

function CatalogWipeRow({
  products,
  rowIndex,
  isMobile,
  revealFirstRowOnMount,
}: {
  products: CatalogProduct[];
  rowIndex: number;
  isMobile: boolean;
  revealFirstRowOnMount: boolean;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const rowInView = useInView(rowRef, { once: true, amount: 0.14 });

  // On desktop/tablet, Row 0 reveals immediately on fresh page open when enabled;
  // subsequent rows reveal left-to-right as each row enters the viewport.
  // On mobile, each individual card reveals on scroll as it enters the viewport.
  const rowRevealed = isMobile
    ? undefined
    : revealFirstRowOnMount && rowIndex === 0
      ? true
      : rowInView;

  const baseDelay =
    !isMobile && revealFirstRowOnMount && rowIndex === 0 ? 0.16 : 0;

  return (
    <div
      ref={rowRef}
      className="relative grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7"
    >
      {products.map((product, colIndex) => (
        <ProductWipeCard
          key={product.id}
          colIndex={colIndex}
          rowRevealed={rowRevealed}
          baseDelay={baseDelay}
          isMobile={isMobile}
        >
          <ProductCard product={product} />
        </ProductWipeCard>
      ))}
    </div>
  );
}

interface CatalogStaircaseGridProps {
  products: CatalogProduct[];
  /** Trigger Row 1 left-to-right wipe immediately on mount (for above-the-fold catalog pages) */
  revealFirstRowOnMount?: boolean;
  className?: string;
}

/**
 * Shared responsive product grid with bottom-to-top curtain wipe reveal:
 * - Desktop/Tablet: left-to-right row cascade (Row 1 immediately on refresh/load when enabled)
 * - Mobile: per-card bottom-to-top wipe reveal as the user scrolls
 */
export function CatalogStaircaseGrid({
  products,
  revealFirstRowOnMount = false,
  className = "",
}: CatalogStaircaseGridProps) {
  const cols = useColumnCount();
  const isMobile = cols === 2;

  const rows = useMemo(() => chunkRows(products, cols), [products, cols]);

  return (
    <div className={`space-y-9 sm:space-y-12 lg:space-y-14 ${className}`}>
      {rows.map((rowProducts, rowIndex) => (
        <CatalogWipeRow
          key={`catalog-row-${cols}-${rowIndex}`}
          products={rowProducts}
          rowIndex={rowIndex}
          isMobile={isMobile}
          revealFirstRowOnMount={revealFirstRowOnMount}
        />
      ))}
    </div>
  );
}
