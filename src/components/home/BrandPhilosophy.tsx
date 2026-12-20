"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Sparkles, Layers, Gem, Truck } from "lucide-react";
import { philosophyData, type PhilosophyPillar } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

const iconMap: Record<PhilosophyPillar["icon"], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  sparkles: Sparkles,
  layers: Layers,
  gem: Gem,
  truck: Truck,
};

export function BrandPhilosophy() {
  const [activeId, setActiveId] = useState<string>(
    philosophyData.defaultActiveId
  );
  const headingWrapRef = useRef<HTMLDivElement | null>(null);
  const headingTextRef = useRef<HTMLSpanElement | null>(null);
  const [fittedFontSize, setFittedFontSize] = useState<number | null>(null);

  useEffect(() => {
    const wrap = headingWrapRef.current;
    const textEl = headingTextRef.current;
    if (!wrap || !textEl) return;

    const fit = () => {
      const targetWidth = wrap.clientWidth;
      const measuredWidth = textEl.getBoundingClientRect().width;
      if (!targetWidth || !measuredWidth) return;
      const currentSize = parseFloat(getComputedStyle(textEl).fontSize);
      if (!currentSize) return;
      const exactSize = currentSize * (targetWidth / measuredWidth) * 0.995;
      setFittedFontSize((prev) =>
        prev !== null && Math.abs(prev - exactSize) < 0.5 ? prev : exactSize
      );
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    if (document.fonts?.ready) {
      document.fonts.ready.then(fit).catch(() => {});
    }
    return () => ro.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="mx-auto max-w-[1680px] px-3 py-14 sm:px-4 sm:py-20 lg:px-5 lg:py-24"
    >
      {/* Edge-to-Edge Editorial Display Heading */}
      <div
        ref={headingWrapRef}
        className="w-full"
        style={{ containerType: "inline-size" }}
      >
        <motion.h2
          id="philosophy-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.78, ease: LUXURY_EASE }}
          style={fittedFontSize ? { fontSize: `${fittedFontSize}px` } : undefined}
          className="w-full text-center font-display text-[13.8cqi] font-semibold leading-[0.94] tracking-[-0.025em]"
        >
          <span ref={headingTextRef} className="inline-block whitespace-nowrap">
            <span className="text-pure-black">{philosophyData.headingPrefix}</span>
            <span className="text-accent">{philosophyData.headingAccent}</span>
          </span>
        </motion.h2>
      </div>

      {/* 2-Column Editorial Layout */}
      <div className="mt-10 grid grid-cols-1 items-start gap-8 md:mt-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: Tall Rounded Lifestyle Photo */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.78, ease: LUXURY_EASE }}
          className="lg:col-span-5"
        >
          <SafeImage
            src={philosophyData.image}
            alt={philosophyData.imageAlt}
            placeholderLabel="Less, But Better."
            placeholderVariant="warm"
            className="aspect-[4/4.4] w-full rounded-2xl shadow-[0_18px_42px_rgba(51,30,17,0.08)] ring-1 ring-dark-brown/8 sm:aspect-[4/4.5]"
            imgClassName="object-cover"
          />
        </motion.div>

        {/* Right: Brand Intro + Interactive 4-Pillar Accordion */}
        <div className="w-full lg:col-span-7 lg:ml-auto lg:max-w-[760px] lg:pt-2">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
            className="mb-7 w-full text-left text-sm leading-relaxed text-dark-brown/85 sm:mb-9 sm:text-[15px]"
          >
            {philosophyData.intro}
          </motion.p>

          <LayoutGroup id="philosophy-accordion">
            <div
              role="list"
              aria-label="Scents by Nimi brand pillars"
              className="flex flex-col gap-2.5"
            >
            {philosophyData.pillars.map((pillar, idx) => {
              const isActive = pillar.id === activeId;
              const Icon = iconMap[pillar.icon];

              return (
                <motion.div
                  key={pillar.id}
                  role="listitem"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.1 + idx * 0.06, ease: LUXURY_EASE },
                    y: { duration: 0.6, delay: 0.1 + idx * 0.06, ease: LUXURY_EASE },
                    layout: { duration: 0.42, ease: LUXURY_EASE },
                  }}
                  className="relative"
                >
                  {/* Shared sliding Dark Brown pill background */}
                  {isActive && (
                    <motion.div
                      layoutId="active-philosophy-bar"
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-dark-brown shadow-[0_12px_30px_rgba(51,30,17,0.18)]"
                      aria-hidden="true"
                    />
                  )}

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setActiveId(pillar.id)}
                    aria-expanded={isActive}
                    className={`relative z-10 flex min-h-[60px] w-full flex-col gap-2 rounded-2xl px-4 py-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex-row sm:items-start sm:gap-6 sm:px-5 sm:py-5 ${
                      isActive
                        ? "text-pure-white"
                        : "text-dark-brown hover:bg-dark-brown/[0.04]"
                    }`}
                  >
                    {/* Left: Icon + Pillar Title */}
                    <div className="flex shrink-0 items-center gap-3 sm:w-[215px]">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isActive
                            ? "bg-pure-white/12 text-accent"
                            : "bg-dark-brown/6 text-dark-brown/65"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <span
                        className={`text-sm font-semibold tracking-[0.005em] sm:text-[15px] ${
                          isActive ? "text-pure-white" : "text-pure-black"
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>

                    {/* Right: Summary + Animated Expanded Detail */}
                    <div className="min-w-0 flex-1 pl-11 sm:pl-0">
                      <p
                        className={`text-xs leading-relaxed transition-colors duration-300 sm:text-[13.5px] ${
                          isActive ? "text-pure-white/85" : "text-dark-brown/68"
                        }`}
                      >
                        {pillar.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isActive && pillar.detail && (
                          <motion.div
                            key={`${pillar.id}-detail`}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.32, ease: LUXURY_EASE }}
                            className="mt-2.5 border-t border-pure-white/15 pt-2.5 text-xs leading-relaxed text-pure-white/75 sm:text-[13px]"
                          >
                            {pillar.detail}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                </motion.div>
              );
            })}
            </div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
