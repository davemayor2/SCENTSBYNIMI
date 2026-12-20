"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { curatedEssentialsData, type EssentialCard } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

interface TiltedCardProps {
  card: EssentialCard;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  isMobile?: boolean;
}

function TiltedEssentialCard({
  card,
  index,
  scrollYProgress,
  isMobile = false,
}: TiltedCardProps) {
  const yParallax = useTransform(
    scrollYProgress,
    [0, 1],
    [
      isMobile ? card.parallaxOffset * 0.25 : card.parallaxOffset,
      isMobile ? -card.parallaxOffset * 0.25 : -card.parallaxOffset,
    ]
  );

  const rotateAngle = isMobile ? card.mobileRotate : card.desktopRotate;

  return (
    <motion.div style={{ y: yParallax }}>
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: rotateAngle }}
        whileInView={{ opacity: 1, y: 0, rotate: rotateAngle }}
        whileHover={
          isMobile
            ? undefined
            : { rotate: 0, y: -8, scale: 1.02 }
        }
        whileTap={{ scale: 0.98 }}
        viewport={REVEAL_VIEWPORT}
        transition={{
          duration: 0.68,
          delay: (index % 4) * 0.07,
          ease: LUXURY_EASE,
        }}
        className="will-change-transform"
      >
        <Link
          href={card.href}
          className="group block overflow-hidden rounded-2xl bg-[#E8DDD5] shadow-[0_14px_34px_rgba(51,30,17,0.08)] ring-1 ring-dark-brown/6 transition-shadow duration-300 hover:shadow-[0_20px_44px_rgba(51,30,17,0.14)]"
        >
          <SafeImage
            src={card.image}
            alt={`${card.title} — ${card.subtitle}`}
            placeholderLabel={card.title}
            placeholderSublabel={card.subtitle}
            placeholderVariant="warm"
            className="aspect-[4/4.35] w-full"
            imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function CuratedEssentials() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const topCards = curatedEssentialsData.cards.filter((c) => c.row === "top");
  const bottomLeftPair = curatedEssentialsData.cards.filter(
    (c) => c.row === "bottom" && c.pairGroup === "left"
  );
  const bottomRightPair = curatedEssentialsData.cards.filter(
    (c) => c.row === "bottom" && c.pairGroup === "right"
  );
  const bottomCards = [...bottomLeftPair, ...bottomRightPair];

  return (
    <section
      ref={sectionRef}
      aria-label="Curated Essentials"
      className="relative overflow-x-clip py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1680px] px-3 sm:px-4 lg:px-5">
        {/* Desktop Editorial Collage (4 above, heading, 2 pairs below) */}
        <div className="hidden md:block">
          {/* Top 4 Cards */}
          <div className="grid grid-cols-4 gap-8 px-2 lg:gap-12 lg:px-6">
            {topCards.map((card, i) => (
              <TiltedEssentialCard
                key={card.id}
                card={card}
                index={i}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>

          {/* Centered Display Heading */}
          <motion.h2
            id="curated-essentials-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.72, ease: LUXURY_EASE }}
            className="my-10 text-center font-display text-[clamp(2.75rem,5.4vw,4.9rem)] font-semibold uppercase leading-[1.02] tracking-[0.02em] text-pure-black lg:my-12"
          >
            {curatedEssentialsData.heading}
          </motion.h2>

          {/* Bottom 4 Cards in Two Balanced Pairs */}
          <div className="grid grid-cols-12 items-center gap-4 px-2 lg:px-4">
            <div className="col-span-5 grid grid-cols-2 gap-4 lg:gap-5">
              {bottomLeftPair.map((card, i) => (
                <TiltedEssentialCard
                  key={card.id}
                  card={card}
                  index={i}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>

            <div className="col-span-2" aria-hidden="true" />

            <div className="col-span-5 grid grid-cols-2 gap-4 lg:gap-5">
              {bottomRightPair.map((card, i) => (
                <TiltedEssentialCard
                  key={card.id}
                  card={card}
                  index={i + 2}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Responsive 2-Column Tilted Grid (Zero Horizontal Overflow) */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 gap-3.5 px-1">
            {topCards.map((card, i) => (
              <TiltedEssentialCard
                key={card.id}
                card={card}
                index={i}
                scrollYProgress={scrollYProgress}
                isMobile
              />
            ))}
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="my-8 text-center font-display text-[clamp(2rem,8.5vw,2.75rem)] font-semibold uppercase leading-[1.05] tracking-[0.02em] text-pure-black"
          >
            {curatedEssentialsData.heading}
          </motion.h2>

          <div className="grid grid-cols-2 gap-3.5 px-1">
            {bottomCards.map((card, i) => (
              <TiltedEssentialCard
                key={card.id}
                card={card}
                index={i}
                scrollYProgress={scrollYProgress}
                isMobile
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
