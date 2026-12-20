"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { journeyBannerData } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { PillButton } from "@/components/ui/PillButton";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

const TILE_RADIUS = 12;

interface BannerSize {
  width: number;
  height: number;
}

export function JourneyBanner() {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const maskId = useId();
  const [size, setSize] = useState<BannerSize>({ width: 0, height: 0 });

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0]);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isDesktop = size.width >= 768;
  const cols = isDesktop ? 5 : 3;
  const rows = 3;
  const gap = isDesktop ? 10 : 7;
  // 2px bleed inset prevents subpixel photo hairlines on fractional aspect heights / DPI scaling
  const bleed = 2;

  const tiles: Array<{ key: string; x: number; y: number; w: number; h: number }> = [];
  if (size.width > 0 && size.height > 0) {
    const innerW = size.width - bleed * 2;
    const innerH = size.height - bleed * 2;
    const tileW = (innerW - gap * (cols - 1)) / cols;
    const tileH = (innerH - gap * (rows - 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        tiles.push({
          key: `tile-${r}-${c}`,
          x: bleed + c * (tileW + gap),
          y: bleed + r * (tileH + gap),
          w: tileW,
          h: tileH,
        });
      }
    }
  }

  return (
    <section
      aria-labelledby="journey-banner-heading"
      className="mx-auto max-w-[1680px] px-3 py-10 sm:px-4 sm:py-14 lg:px-5 lg:py-16"
    >
      <motion.div
        ref={bannerRef}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.78, ease: LUXURY_EASE }}
        className="relative flex aspect-[4/4.2] w-full items-center justify-center overflow-hidden rounded-[12px] bg-cream sm:aspect-[16/10] lg:aspect-[16/9]"
      >
        {/* Single Cohesive Background Image (inset inside bleed so edges never peek past mask) */}
        <div className="pointer-events-none absolute inset-[2px] overflow-hidden">
          <motion.div
            style={{ scale: bgScale }}
            className="h-full w-full will-change-transform"
          >
            <SafeImage
              src={journeyBannerData.image}
              alt={journeyBannerData.imageAlt}
              placeholderVariant="dark"
              placeholderLabel="Scent That Moves With Every Journey"
              className="h-full w-full"
              imgClassName="object-cover object-center"
            />
          </motion.div>
        </div>

        {/* Warm Editorial Legibility Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] bg-[radial-gradient(circle_at_center,rgba(51,30,17,0.52)_0%,rgba(51,30,17,0.3)_58%,rgba(51,30,17,0.38)_100%)]"
        />

        {/* Crisp #FFF4ED Rounded-Tile Mosaic Mask (every tile has 12px rounded corners) */}
        {size.width > 0 && size.height > 0 && (
          <svg
            aria-hidden="true"
            width={size.width}
            height={size.height}
            viewBox={`0 0 ${size.width} ${size.height}`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute -inset-[1px] z-10 h-[calc(100%+2px)] w-[calc(100%+2px)]"
          >
            <defs>
              <mask id={maskId}>
                <rect
                  x="-2"
                  y="-2"
                  width={size.width + 4}
                  height={size.height + 4}
                  fill="white"
                />
                {tiles.map((tile) => (
                  <rect
                    key={tile.key}
                    x={tile.x}
                    y={tile.y}
                    width={tile.w}
                    height={tile.h}
                    rx={TILE_RADIUS}
                    ry={TILE_RADIUS}
                    fill="black"
                  />
                ))}
              </mask>
            </defs>
            <rect
              x="-2"
              y="-2"
              width={size.width + 4}
              height={size.height + 4}
              fill="#FFF4ED"
              mask={`url(#${maskId})`}
            />
          </svg>
        )}

        {/* Centered White Editorial Text & CTA (nudged slightly lower on mobile to clear row-1 cream gutter) */}
        <div className="relative z-20 mx-auto flex max-w-[680px] flex-col items-center px-6 pt-8 text-center sm:pt-0">
          <motion.h2
            id="journey-banner-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.72, delay: 0.1, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2rem,4.8vw,3.9rem)] font-semibold leading-[1.06] text-pure-white drop-shadow-[0_6px_26px_rgba(51,30,17,0.5)]"
          >
            {journeyBannerData.headlineLine1}
            <br />
            {journeyBannerData.headlineLine2}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-6 sm:mt-7"
          >
            <PillButton
              href={journeyBannerData.cta.href}
              label={journeyBannerData.cta.label}
              variant="white"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
