"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Vauren / Runway-style diagonal staircase wave reveal.
 * Cards stay crisp & solid (fast 0.22s opacity) while climbing left-to-right
 * from progressively deeper vertical offsets with quintic ease-out deceleration,
 * settling cleanly onto one level baseline.
 *
 * Reusable across "Scents Worth Keeping.", "The Latest in SCENTS BY NIMI",
 * and product pricing grids on upcoming pages.
 */
export const VAUREN_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface StaircaseCardProps {
  /** Column index within the current row (0, 1, 2, 3...) */
  colIndex: number;
  /** Whether the row/stage has triggered the reveal */
  revealed: boolean;
  /** Compact offsets for mobile viewports */
  isMobile?: boolean;
  /** Extra delay offset (seconds) if a header leads the row */
  baseDelay?: number;
  className?: string;
  children: React.ReactNode;
}

export function StaircaseCard({
  colIndex,
  revealed,
  isMobile = false,
  baseDelay = 0,
  className = "",
  children,
}: StaircaseCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const startY = isMobile ? 72 + colIndex * 26 : 110 + colIndex * 24;
  const delay = baseDelay + colIndex * (isMobile ? 0.1 : 0.11);
  const yDuration = isMobile ? 0.85 : 1.0;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: startY }}
      animate={
        revealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: startY }
      }
      transition={
        revealed
          ? {
              y: { duration: yDuration, delay, ease: VAUREN_EASE },
              opacity: { duration: 0.22, delay, ease: "easeOut" },
            }
          : {
              duration: 0.2,
              ease: "easeOut",
            }
      }
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
