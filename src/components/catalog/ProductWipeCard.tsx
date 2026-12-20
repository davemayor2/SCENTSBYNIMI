"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { LUXURY_EASE } from "@/lib/motion";

interface ProductWipeCardProps {
  /** Column index within the current row (drives left-to-right desktop stagger) */
  colIndex: number;
  /**
   * When provided (desktop row mode), the parent row controls when all cards in
   * the row trigger left-to-right. When undefined (mobile scroll mode), each
   * card tracks its own viewport entry via IntersectionObserver.
   */
  rowRevealed?: boolean;
  /** Optional base delay (seconds) before the left-to-right cascade begins */
  baseDelay?: number;
  /** Use tighter mobile stagger when each card reveals individually on scroll */
  isMobile?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Bottom-to-top curtain wipe reveal for product cards.
 * - Clips from bottom edge (`inset(100% 0% 0% 0%)`) upward to full frame
 *   (`inset(0% 0% 0% 0%)`) with a subtle upward settle.
 * - Staggers left-to-right per row on desktop (including on fresh page mount)
 *   and reveals smoothly per card as the user scrolls on mobile.
 */
export function ProductWipeCard({
  colIndex,
  rowRevealed,
  baseDelay = 0,
  isMobile = false,
  className = "",
  children,
}: ProductWipeCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const selfInView = useInView(cardRef, { once: true, amount: 0.16 });

  const revealed = rowRevealed !== undefined ? rowRevealed : selfInView;
  const delay = baseDelay + (isMobile ? (colIndex % 2) * 0.08 : colIndex * 0.1);
  const duration = isMobile ? 0.72 : 0.82;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 18 }}
      animate={
        revealed
          ? { clipPath: "inset(0% 0% 0% 0%)", y: 0 }
          : { clipPath: "inset(100% 0% 0% 0%)", y: 18 }
      }
      transition={{
        clipPath: { duration, delay, ease: LUXURY_EASE },
        y: { duration, delay, ease: LUXURY_EASE },
      }}
      className={`will-change-[clip-path,transform] ${className}`}
    >
      {children}
    </motion.div>
  );
}
