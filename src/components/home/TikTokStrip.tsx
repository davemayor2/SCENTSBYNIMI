"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Play } from "lucide-react";
import { tiktokStripData, type TikTokReel } from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

function TikTokGlyph({ className = "h-5 w-5" }: { className?: string }) {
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

function ReelCard({
  reel,
  inView,
}: {
  reel: TikTokReel;
  inView: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const encodedVideo = reel.videoSrc ? encodeURI(reel.videoSrc) : "";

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
    <motion.a
      href={reel.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch "${reel.title}" on TikTok (${tiktokStripData.handle})`}
      whileTap={{ scale: 0.98 }}
      className="group relative block aspect-[4/4.8] w-full overflow-hidden rounded-[12px] bg-[#E6DBD3] ring-1 ring-dark-brown/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {encodedVideo ? (
        <video
          ref={videoRef}
          src={encodedVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      ) : (
        <SafeImage
          src={reel.image}
          alt={reel.title}
          placeholderVariant="minimal"
          className="h-full w-full"
          imgClassName="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      )}

      {/* Subtle warm editorial bottom gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-brown/55 via-transparent to-dark-brown/8 opacity-70 transition-opacity duration-300 group-hover:opacity-90"
      />

      {/* Centered TikTok / Play Icon Badge */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pure-white/90 text-dark-brown shadow-[0_8px_24px_rgba(51,30,17,0.16)] backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:bg-accent group-hover:text-pure-white">
          <TikTokGlyph className="h-5 w-5 group-hover:hidden" />
          <Play className="hidden h-5 w-5 fill-current pl-0.5 group-hover:block" />
        </span>
      </div>

      {/* Subtle Bottom Handle */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-3.5 text-[11px] font-medium text-pure-white/90">
        <span>{tiktokStripData.handle}</span>
        {reel.views && <span className="text-pure-white/75">{reel.views}</span>}
      </div>
    </motion.a>
  );
}

export function TikTokStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tiktok-heading"
      className="overflow-x-clip py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1680px] px-3 sm:px-4 lg:px-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="mb-8 text-center sm:mb-11"
        >
          <h2
            id="tiktok-heading"
            className="font-display text-[clamp(2.1rem,4vw,3.2rem)] font-semibold leading-[1.08] text-pure-black"
          >
            {tiktokStripData.heading}
          </h2>
          <a
            href={tiktokStripData.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-dark-brown/70 transition-colors hover:text-accent"
          >
            <TikTokGlyph className="h-3.5 w-3.5" />
            <span>{tiktokStripData.handle}</span>
          </a>
        </motion.div>
      </div>

      {/* Seamless Infinite Auto-Scrolling Strip (pauses smoothly on hover) */}
      <div className="w-full overflow-hidden py-1">
        <div className="animate-tiktok-marquee flex w-max">
          {[0, 1].map((dupIndex) => (
            <div
              key={`tiktok-track-${dupIndex}`}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 gap-4 pr-4 lg:gap-5 lg:pr-5"
            >
              {tiktokStripData.reels.map((reel) => (
                <div
                  key={`${reel.id}-${dupIndex}`}
                  className="w-[205px] shrink-0 sm:w-[230px] lg:w-[250px]"
                >
                  <ReelCard reel={reel} inView={inView} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
