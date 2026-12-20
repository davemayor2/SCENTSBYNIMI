"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { CatalogProduct } from "@/data/perfumesData";
import { ProductCard } from "@/components/catalog/ProductCard";

interface ColumnSpec {
  range: [number, number];
  yOffset: [number, number];
}

const DESKTOP_SPECS: ColumnSpec[] = [
  { range: [0, 0.72], yOffset: [30, 0] },
  { range: [0.04, 0.8], yOffset: [75, 0] },
  { range: [0.08, 0.88], yOffset: [125, 0] },
  { range: [0.12, 0.96], yOffset: [175, 0] },
];

const TABLET_SPECS: ColumnSpec[] = [
  { range: [0, 0.74], yOffset: [28, 0] },
  { range: [0.06, 0.84], yOffset: [76, 0] },
  { range: [0.12, 0.94], yOffset: [128, 0] },
];

const MOBILE_SPECS: ColumnSpec[] = [
  { range: [0, 0.78], yOffset: [24, 0] },
  { range: [0.08, 0.92], yOffset: [64, 0] },
];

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

function StaircaseCatalogItem({
  product,
  colIndex,
  cols,
  smoothProgress,
  reducedMotion,
}: {
  product: CatalogProduct;
  colIndex: number;
  cols: 2 | 3 | 4;
  smoothProgress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const specs =
    cols === 4 ? DESKTOP_SPECS : cols === 3 ? TABLET_SPECS : MOBILE_SPECS;
  const spec = specs[colIndex % specs.length];

  const y = useTransform(smoothProgress, spec.range, spec.yOffset, {
    clamp: true,
  });

  return (
    <motion.div
      style={{ y: reducedMotion ? 0 : y }}
      className="will-change-transform"
    >
      <ProductCard product={product} />
    </motion.div>
  );
}

function CatalogRow({
  products,
  cols,
  reducedMotion,
}: {
  products: CatalogProduct[];
  cols: 2 | 3 | 4;
  reducedMotion: boolean;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      ref={rowRef}
      className="relative grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7"
    >
      {products.map((product, colIndex) => (
        <StaircaseCatalogItem
          key={product.id}
          product={product}
          colIndex={colIndex}
          cols={cols}
          smoothProgress={smoothProgress}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}

interface CatalogStaircaseGridProps {
  products: CatalogProduct[];
  className?: string;
}

/**
 * Shared scroll-linked diagonal staircase product grid used across
 * `/perfumes`, `/fragrance-oils`, `/layering-combos`, and upcoming catalog views.
 */
export function CatalogStaircaseGrid({
  products,
  className = "",
}: CatalogStaircaseGridProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const cols = useColumnCount();

  const rows = useMemo(() => chunkRows(products, cols), [products, cols]);

  return (
    <div className={`space-y-9 sm:space-y-12 lg:space-y-16 ${className}`}>
      {rows.map((rowProducts, rowIndex) => (
        <CatalogRow
          key={`catalog-row-${cols}-${rowIndex}`}
          products={rowProducts}
          cols={cols}
          reducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
