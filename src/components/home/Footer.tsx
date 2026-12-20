"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { Instagram } from "lucide-react";
import { brandMeta, footerData } from "@/data/homeData";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
    </svg>
  );
}

function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
    </svg>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inView = useInView(footerRef, { amount: 0.05 });
  const encodedVideo = encodeURI(footerData.videoSrc);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <footer
      ref={footerRef}
      className="w-full overflow-x-clip bg-dark-brown text-pure-white"
    >
      <div className="mx-auto max-w-[1680px] px-4 pt-12 sm:px-6 sm:pt-14 lg:px-10">
        {/* Top Row: Serif Tagline + Store/WhatsApp Line | Nav Links + Circular Socials */}
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-start">
          {/* Left */}
          <div>
            <h2 className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-tight text-pure-white">
              {footerData.tagline}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-pure-white/85 sm:text-[13.5px]">
              {footerData.storeNote} • WhatsApp:{" "}
              <a
                href={brandMeta.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {brandMeta.whatsappDisplay}
              </a>
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4 md:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end lg:gap-x-9">
                {footerData.quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center text-sm font-normal text-pure-white/90 transition-colors hover:text-accent sm:text-[15px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Circular Outlined Social Icons (Facebook, Instagram, TikTok) */}
            <div className="flex items-center gap-2.5 md:justify-end">
              <a
                href={brandMeta.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Scents by Nimi on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pure-white/55 text-pure-white transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-pure-white"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={brandMeta.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Scents by Nimi on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pure-white/55 text-pure-white transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-pure-white"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={brandMeta.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Scents by Nimi on TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-pure-white/55 text-pure-white transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-pure-white"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: Rounded Video Box (Left) + Oversized SCENTSBYNIMI Wordmark (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="mt-7 flex flex-col items-start justify-between gap-8 pb-9 md:mt-8 md:flex-row md:items-center md:pb-11"
        >
          {/* Left Rounded Video Box */}
          <div className="relative aspect-[16/10] w-full max-w-[330px] shrink-0 overflow-hidden rounded-[12px] bg-[#D8D8D8] sm:w-[320px] md:w-[350px] lg:w-[380px]">
            <video
              ref={videoRef}
              src={encodedVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedData={(e) => {
                if (inView) {
                  e.currentTarget.muted = true;
                  e.currentTarget.play().catch(() => {});
                }
              }}
              aria-label="Scents by Nimi showcase video"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Oversized Wordmark */}
          <div className="w-full overflow-hidden md:w-auto md:text-right">
            <p className="font-display text-[clamp(2.5rem,7.2vw,6.4rem)] font-semibold uppercase leading-[0.88] tracking-[0.01em] text-pure-white select-none">
              {brandMeta.wordmark}
            </p>
          </div>
        </motion.div>

        {/* Bottom Hairline Divider & Centered Copyright */}
        <div className="border-t border-pure-white/35 py-5 text-center">
          <p className="text-xs tracking-[0.01em] text-pure-white/85 sm:text-[13px]">
            {brandMeta.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
