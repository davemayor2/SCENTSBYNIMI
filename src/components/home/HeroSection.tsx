"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { heroData, trustStripItems } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { PillButton } from "@/components/ui/PillButton";
import { LUXURY_EASE } from "@/lib/motion";

const trustLinkClass =
  "inline-flex min-h-[38px] items-center py-1 text-[13px] font-medium tracking-[0.02em] text-pure-black underline decoration-pure-black decoration-[0.5px] underline-offset-[5px] transition-colors duration-300 ease-out hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type HeadlineWord = {
  text: string;
  accent?: boolean;
  breakAfter?: boolean;
  mobileBreakAfter?: boolean;
};

function buildHeadlineWords(): HeadlineWord[] {
  const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
  const prefix = words(heroData.headlinePrefix);
  const suffix1 = words(heroData.headlineSuffixLine1);
  const suffix2 = words(heroData.headlineSuffixLine2);
  const all: HeadlineWord[] = [
    ...prefix.map((text, i) => ({
      text,
      // Mobile: break after first word ("Crafted / for the Art")
      mobileBreakAfter: i === 0,
    })),
    { text: heroData.headlineAccent, accent: true, mobileBreakAfter: true },
    ...suffix1.map((text, i) => ({
      text,
      breakAfter: i === suffix1.length - 1,
      mobileBreakAfter: i === suffix1.length - 1,
    })),
    ...suffix2.map((text) => ({ text })),
  ];
  // Desktop: line break sits before the accent word ("Art")
  return all.map((w, i) => (all[i + 1]?.accent ? { ...w, breakAfter: true } : w));
}

const headlineWords = buildHeadlineWords();
const headlineText = headlineWords.map((w) => w.text).join(" ");

export function HeroSection() {
  const headlineContainer = {
    hidden: {},
    visible: {
      transition: { delayChildren: 0.3, staggerChildren: 0.08 },
    },
  };
  // Soft blur-in: text starts blurred + faded, blur clears quickly as the word is revealed
  const headlineWord = {
    hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        opacity: { duration: 0.65, ease: LUXURY_EASE },
        y: { duration: 0.65, ease: LUXURY_EASE },
        filter: { duration: 0.45, ease: "easeOut" as const },
      },
    },
  };

  return (
    <section
      aria-label="Hero showcase"
      className="mx-auto max-w-[1680px] px-3 pb-8 pt-2 sm:px-4 sm:pb-10 sm:pt-3 lg:px-5"
    >
      {/* Contained Rounded Hero Card */}
      <div className="relative flex min-h-[590px] flex-col justify-between overflow-hidden rounded-[19px] bg-dark-brown shadow-[0_24px_60px_rgba(51,30,17,0.12)] sm:min-h-[600px] lg:min-h-[650px]">
        {/* Full-bleed Background Image with subtle entrance settle */}
        <motion.div
          initial={{ scale: 1.03, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <SafeImage
            src={heroData.backgroundImage}
            alt={heroData.backgroundAlt}
            priority
            placeholderVariant="dark"
            placeholderLabel="Scents by Nimi"
            className="h-full w-full"
            imgClassName="object-cover object-[66%_center] sm:object-center"
          />
        </motion.div>

        {/* Warm dark editorial gradient scrim for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(108deg,rgba(51,30,17,0.72)_0%,rgba(51,30,17,0.42)_48%,rgba(51,30,17,0.12)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-brown/60 via-transparent to-dark-brown/15 sm:from-dark-brown/30"
        />

        {/* Top Row: Mobile subtle badge / Desktop Floating Glass-White Card */}
        <div className="relative z-10 flex items-start justify-between p-5 sm:justify-end sm:p-6 lg:p-8">
          {/* Compact mobile badge so it never crowds the headline */}
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-pure-white/25 bg-pure-white/12 px-3.5 py-1.5 backdrop-blur-md sm:hidden"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-[11px] font-medium tracking-[0.04em] text-pure-white">
              {heroData.floatingCard.kicker}
            </span>
          </motion.div>

          {/* Top-right floating highlight card (tablet & desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: LUXURY_EASE }}
            className="hidden sm:block"
          >
            <Link
              href={heroData.floatingCard.href}
              className="group flex max-w-[340px] items-center gap-4 rounded-[10px] border border-pure-white/60 bg-pure-white/95 p-3.5 pr-6 shadow-[0_14px_38px_rgba(51,30,17,0.2)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5"
            >
              <SafeImage
                src={heroData.floatingCard.image}
                alt={heroData.floatingCard.imageAlt}
                priority
                placeholderVariant="warm"
                className="h-[84px] w-[84px] shrink-0 rounded-md"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="min-w-0">
                <p className="font-display text-[17px] font-semibold leading-tight tracking-[0.02em] text-accent">
                  {heroData.floatingCard.kicker}
                </p>
                <p className="mt-1 text-[19px] font-semibold leading-[1.22] text-dark-brown">
                  {heroData.floatingCard.title}
                </p>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Left-Aligned Hero Headline, Subheading & Pill CTAs */}
        <div className="relative z-10 mt-auto max-w-[660px] px-6 pb-8 pt-10 sm:px-10 sm:pb-12 sm:pt-8 lg:px-14 lg:pb-14">
          {/* Eyebrow pill (tablet & desktop; mobile uses the top badge) */}
          <motion.span
            initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              opacity: { duration: 0.6, delay: 0.15, ease: LUXURY_EASE },
              y: { duration: 0.6, delay: 0.15, ease: LUXURY_EASE },
              filter: { duration: 0.4, delay: 0.15, ease: "easeOut" },
            }}
            className="mb-4 hidden items-center gap-2 rounded-full border border-pure-white/30 bg-pure-white/10 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-pure-white uppercase backdrop-blur-md sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {heroData.eyebrow}
          </motion.span>

          <motion.h1
            aria-label={headlineText}
            variants={headlineContainer}
            initial="hidden"
            animate="visible"
            className="text-[clamp(2.75rem,11.5vw,3.35rem)] font-medium leading-[1.02] tracking-[-0.03em] text-pure-white sm:text-[clamp(2.75rem,5.4vw,4.3rem)] sm:leading-[1.08] sm:tracking-[-0.02em]"
          >
            {headlineWords.map((word, i) => (
              <React.Fragment key={`${word.text}-${i}`}>
                <motion.span
                  aria-hidden="true"
                  variants={headlineWord}
                  className={`inline-block will-change-transform ${word.accent
                    ? "font-hero-accent font-normal italic tracking-[-0.01em]"
                    : ""
                    }`}
                >
                  {word.text}
                </motion.span>
                {word.mobileBreakAfter && word.breakAfter ? (
                  <br />
                ) : word.mobileBreakAfter ? (
                  <>
                    <br className="sm:hidden" />
                    <span className="hidden sm:inline"> </span>
                  </>
                ) : word.breakAfter ? (
                  <>
                    <span className="sm:hidden"> </span>
                    <br className="hidden sm:inline" />
                  </>
                ) : (
                  " "
                )}
              </React.Fragment>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              opacity: { duration: 0.55, delay: 0.65, ease: LUXURY_EASE },
              y: { duration: 0.55, delay: 0.65, ease: LUXURY_EASE },
              filter: { duration: 0.4, delay: 0.65, ease: "easeOut" },
            }}
            className="mt-5 max-w-[330px] text-[15px] leading-[1.55] text-[#E6E6E6] sm:max-w-[465px] sm:leading-relaxed"
          >
            {heroData.subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.8, ease: LUXURY_EASE }}
            className="mt-7 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center"
          >
            <PillButton
              href={heroData.primaryCta.href}
              label={heroData.primaryCta.label}
              variant="white"
              className="min-w-[225px] sm:min-w-0"
            />
            <PillButton
              href={heroData.secondaryCta.href}
              label={heroData.secondaryCta.label}
              variant="outline"
              className="min-w-[225px] sm:min-w-0"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Trust Strip: Left-aligned vertical stack on mobile, balanced row on desktop */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.48, ease: LUXURY_EASE }}
        className="mt-4 sm:mt-5"
      >
        <ul
          aria-label="Store highlights"
          className="flex flex-col items-start gap-1 px-1 md:flex-row md:items-center md:justify-between md:gap-4"
        >
          {trustStripItems.map((item) => (
            <li key={item.id}>
              <Link href={item.href} className={trustLinkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
