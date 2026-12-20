"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface CardVideoProps {
  src: string;
  poster?: string;
  label: string;
  className?: string;
  /** Play promptly on mount (used on the Product Details primary media frame) */
  eagerPlay?: boolean;
}

/**
 * Mobile-safe looping video renderer for product catalog cards & detail views.
 * Plays only when the card is inside/near the viewport via IntersectionObserver
 * (or immediately on mount when `eagerPlay` is true), pauses when scrolled away
 * or when prefers-reduced-motion is active, and keeps a neutral #D8D8D8 surface
 * underneath while buffering to prevent black flashes.
 */
export function CardVideo({
  src,
  poster,
  label,
  className = "",
  eagerPlay = false,
}: CardVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [inView, setInView] = useState(eagerPlay);
  const [hasFrame, setHasFrame] = useState(false);

  const encodedSrc = src ? encodeURI(src) : "";

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    if (prefersReducedMotion || !inView) {
      video.pause();
      return;
    }

    video.play().catch(() => {
      /* Autoplay can be restricted in low-power modes; still frame stays visible */
    });
  }, [inView, prefersReducedMotion, encodedSrc]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-[inherit] bg-[#D8D8D8]"
    >
      {encodedSrc && (
        <video
          ref={videoRef}
          src={encodedSrc}
          poster={poster || undefined}
          muted
          loop
          playsInline
          autoPlay={eagerPlay && !prefersReducedMotion}
          preload={eagerPlay ? "auto" : "metadata"}
          aria-label={label}
          onLoadedData={(e) => {
            setHasFrame(true);
            if (!prefersReducedMotion && inView) {
              e.currentTarget.muted = true;
              e.currentTarget.play().catch(() => {});
            }
          }}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            hasFrame ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
}
