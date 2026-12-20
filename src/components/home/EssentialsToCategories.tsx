"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  curatedEssentialsData,
  essentialsCards,
  scentsWorthKeepingData,
  type CategoryShowcaseItem,
  type EssentialsCard,
} from "@/data/homeData";
import { SafeImage } from "@/components/ui/SafeImage";
import { PillButton } from "@/components/ui/PillButton";
import { StaircaseCard, VAUREN_EASE } from "@/components/ui/StaircaseCard";
import { CuratedEssentials } from "@/components/home/CuratedEssentials";
import { ScentsWorthKeeping } from "@/components/home/ScentsWorthKeeping";

/* -------------------------------------------------------------------------- */
/*  Choreography constants (all in smoothed scroll progress 0 -> 1)           */
/* -------------------------------------------------------------------------- */

const HEADING_FADE: [number, number] = [0.15, 0.48];
const DECK_FADE: [number, number] = [0.6, 0.68];
const PORTAL_APPEAR: [number, number] = [0.6, 0.63];
const PORTAL_EXPAND: [number, number] = [0.64, 0.84];
const PORTAL_ACTIVE_AT = 0.6;
const CONTENT_REVEAL_AT = 0.78;
const CONTENT_RESET_AT = 0.68;
const VIDEO_PAUSE_AT = 0.72;

/** Merged deck size — the portal rectangle opens from exactly this rect. */
const DECK = {
  desktop: { w: 264, h: 330, r: 17 },
  mobile: { w: 194, h: 248, r: 14 },
};

interface StageDims {
  /** Full sticky stage width / height (px) */
  w: number;
  h: number;
  /** Frame below the navbar where the collage is centred */
  top: number;
  fh: number;
  mobile: boolean;
}

const INITIAL_DIMS: StageDims = { w: 0, h: 0, top: 72, fh: 0, mobile: false };

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const progressIn = (p: number, [a, b]: [number, number]) =>
  clamp((p - a) / (b - a), 0, 1);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Start scale adapts to screen height so all 8 cards stay framed. */
const startScaleFor = (d: StageDims) =>
  d.mobile
    ? clamp((0.19 * d.fh) / DECK.mobile.h, 0.56, 0.72)
    : clamp(0.00112 * d.fh, 0.68, 0.88);

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Combines scroll progress + measured stage dims into a derived motion value.
 * Motion auto-tracks the `.get()` calls, so it updates when either changes.
 */
function useStageValue<O>(
  progress: MotionValue<number>,
  dims: MotionValue<StageDims>,
  fn: (p: number, d: StageDims) => O
): MotionValue<O> {
  return useTransform(() => fn(progress.get(), dims.get()));
}

/* -------------------------------------------------------------------------- */
/*  Public component                                                          */
/* -------------------------------------------------------------------------- */

export function EssentialsToCategories() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Reduced motion: two normal stacked static sections, no pinned choreography.
  if (mounted && prefersReducedMotion) {
    return (
      <>
        <CuratedEssentials />
        <ScentsWorthKeeping />
      </>
    );
  }

  return <PinnedEssentialsStage />;
}

/* -------------------------------------------------------------------------- */
/*  Pinned scroll stage                                                       */
/* -------------------------------------------------------------------------- */

function PinnedEssentialsStage() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  /* ---- Measure the sticky stage (drives px-accurate offsets + portal rect) */
  const dims = useMotionValue<StageDims>(INITIAL_DIMS);

  useIsoLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const vw = window.innerWidth;
      const navH = vw >= 640 ? 72 : 64;
      const h = stage.clientHeight;
      dims.set({
        w: stage.clientWidth,
        h,
        top: navH,
        fh: Math.max(0, h - navH),
        mobile: vw < 768,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [dims]);

  /* ---- Threshold-driven UI state (only re-renders when a threshold flips) */
  const [portalActive, setPortalActive] = useState(false);
  const [cardsRevealed, setCardsRevealed] = useState(false);
  const [beforeMerge, setBeforeMerge] = useState(true);
  const [inView, setInView] = useState(false);

  useMotionValueEvent(progress, "change", (p) => {
    setPortalActive(p >= PORTAL_ACTIVE_AT);
    setBeforeMerge(p < VIDEO_PAUSE_AT);
    setCardsRevealed((prev) => {
      if (!prev && p >= CONTENT_REVEAL_AT) return true;
      if (prev && p < CONTENT_RESET_AT) return false;
      return prev;
    });
  });

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlayVideos = inView && beforeMerge;

  /* ---- Layer 1: heading + deck */
  const headingOpacity = useTransform(progress, HEADING_FADE, [1, 0]);
  const headingScale = useTransform(progress, HEADING_FADE, [1, 0.94]);
  const deckOpacity = useTransform(progress, DECK_FADE, [1, 0]);

  /* ---- Layer 2: portal */
  const portalOpacity = useTransform(progress, PORTAL_APPEAR, [0, 1]);
  const portalClip = useStageValue(progress, dims, (p, d) => {
    const deck = d.mobile ? DECK.mobile : DECK.desktop;
    const cy = d.top + d.fh / 2;
    const top = Math.max(0, cy - deck.h / 2);
    const bottom = Math.max(0, d.h - (cy + deck.h / 2));
    const side = Math.max(0, (d.w - deck.w) / 2);
    const k = 1 - easeInOutCubic(progressIn(p, PORTAL_EXPAND));
    return `inset(${top * k}px ${side * k}px ${bottom * k}px ${side * k}px round ${deck.r * k}px)`;
  });

  return (
    <section
      ref={wrapperRef}
      aria-label="Curated Essentials and Scents Worth Keeping"
      className="relative h-[320vh] w-full md:h-[380vh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-cream"
      >
        {/* Frame below the navbar: collage + heading are centred inside it */}
        <div className="absolute inset-x-0 bottom-0 top-16 sm:top-[72px]">
          {/* Centered heading (z-10, behind cards) */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
            <motion.h2
              style={{ opacity: headingOpacity, scale: headingScale }}
              className="text-center font-display text-[clamp(2.25rem,10.5vw,3rem)] font-semibold uppercase leading-[1.12] tracking-[0.02em] text-pure-black will-change-transform md:text-[clamp(2.75rem,5.4vw,4.9rem)] md:leading-[1.02]"
            >
              {curatedEssentialsData.heading.split(" ").map((word, idx) => (
                <React.Fragment key={word}>
                  {idx > 0 && (
                    <>
                      <br className="md:hidden" />
                      <span className="hidden md:inline"> </span>
                    </>
                  )}
                  {word}
                </React.Fragment>
              ))}
            </motion.h2>
          </div>

          {/* Converging card deck (z-20) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: deckOpacity }}
            className="pointer-events-none absolute inset-0 z-20"
          >
            {essentialsCards.map((card) => (
              <ConvergingCard
                key={card.id}
                card={card}
                progress={progress}
                dims={dims}
                shouldPlay={shouldPlayVideos}
              />
            ))}
          </motion.div>
        </div>

        {/* Layer 2: Expanding rectangle portal -> Scents Worth Keeping (z-30) */}
        <motion.div
          style={{
            opacity: portalOpacity,
            clipPath: portalClip,
            visibility: portalActive ? "visible" : "hidden",
          }}
          className="absolute inset-0 z-30 will-change-[clip-path]"
        >
          <CategoriesPortalContent revealed={cardsRevealed} />
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Layer 1 — converging card                                                 */
/* -------------------------------------------------------------------------- */

function ConvergingCard({
  card,
  progress,
  dims,
  shouldPlay,
}: {
  card: EssentialsCard;
  progress: MotionValue<number>;
  dims: MotionValue<StageDims>;
  shouldPlay: boolean;
}) {
  const t = (p: number) => easeInOutCubic(progressIn(p, card.convergeRange));

  const x = useStageValue(progress, dims, (p, d) => {
    const pos = d.mobile ? card.startPos.mobile : card.startPos.desktop;
    const effW = d.mobile ? d.w : Math.min(d.w, 1500);
    return (pos.x / 100) * effW * (1 - t(p));
  });
  const y = useStageValue(progress, dims, (p, d) => {
    const pos = d.mobile ? card.startPos.mobile : card.startPos.desktop;
    return (pos.y / 100) * d.fh * (1 - t(p));
  });
  const rotate = useStageValue(progress, dims, (p, d) => {
    const r = d.mobile ? card.startRotate.mobile : card.startRotate.desktop;
    return r * (1 - t(p));
  });
  const scale = useStageValue(progress, dims, (p, d) => {
    const s0 = startScaleFor(d);
    return s0 + (1 - s0) * t(p);
  });

  return (
    <motion.div
      style={{ x, y, rotate, scale, zIndex: card.zIndex }}
      className="absolute left-1/2 top-1/2 -ml-[97px] -mt-[124px] h-[248px] w-[194px] will-change-transform md:-ml-[132px] md:-mt-[165px] md:h-[330px] md:w-[264px]"
    >
      <EssentialVideoCard card={card} shouldPlay={shouldPlay} />
    </motion.div>
  );
}

function EssentialVideoCard({
  card,
  shouldPlay,
}: {
  card: EssentialsCard;
  shouldPlay: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const encodedSrc = card.videoSrc ? encodeURI(card.videoSrc) : "";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    if (shouldPlay) {
      video.play().catch(() => {
        /* autoplay can be blocked; poster/first frame stays visible */
      });
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#D8D8D8] shadow-[0_18px_40px_rgba(51,30,17,0.1)] ring-1 ring-black/5 md:rounded-2xl">
      {encodedSrc ? (
        <video
          ref={videoRef}
          src={encodedSrc}
          poster={card.posterSrc || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={(e) => {
            if (shouldPlay) {
              e.currentTarget.muted = true;
              e.currentTarget.play().catch(() => {});
            }
          }}
          aria-label={card.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          {/* Soft sheen + depth so the placeholder reads as intentional */}
          <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.08)_38%,rgba(0,0,0,0)_60%,rgba(0,0,0,0.06)_100%)]" />
          <div className="absolute inset-[6px] rounded-[inherit] border border-white/35 md:inset-2" />
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Layer 2 — Scents Worth Keeping content (Vauren diagonal staircase wave)   */
/* -------------------------------------------------------------------------- */

function CategoriesPortalContent({ revealed }: { revealed: boolean }) {
  const { heading, description, categories, cta, backgroundImage } =
    scentsWorthKeepingData;

  return (
    <div className="absolute inset-0 bg-dark-brown">
      {/* Softly blurred moody perfume background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={backgroundImage}
          alt=""
          placeholderVariant="dark"
          className="h-full w-full"
          imgClassName="scale-110 object-cover blur-[10px] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-brown/78 via-dark-brown/60 to-dark-brown/86" />
      </div>

      <div
        inert={!revealed}
        className={`relative mx-auto flex h-full max-w-[1680px] flex-col px-3 pb-4 pt-[76px] sm:px-4 sm:pt-[84px] md:pb-6 lg:px-5 lg:pt-[88px] ${
          revealed ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Header row */}
        <div className="flex flex-col justify-between gap-2.5 md:flex-row md:items-end md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.72, ease: VAUREN_EASE }}
          >
            <h2 className="font-display text-[clamp(1.9rem,8vw,2.4rem)] font-semibold leading-[1.06] text-pure-white md:text-[clamp(2.1rem,4vw,3.35rem)]">
              {heading}
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.72, delay: 0.08, ease: VAUREN_EASE }}
          >
            <p className="line-clamp-3 max-w-[420px] text-[13px] leading-relaxed text-pure-white/85 sm:text-sm md:line-clamp-none md:text-right md:text-[15px]">
              {description}
            </p>
          </motion.div>
        </div>

        {/* Desktop: 3-column asymmetric showcase with Vauren left-to-right staircase wave */}
        <div className="mx-auto mt-4 hidden min-h-0 w-full max-w-[1160px] flex-1 grid-cols-3 grid-rows-[minmax(0,1fr)_auto] gap-x-8 gap-y-4 md:grid lg:mt-5 lg:gap-x-14">
          <StaircaseCard
            colIndex={0}
            revealed={revealed}
            baseDelay={0.05}
            className="col-start-1 row-span-2 row-start-1 min-h-0"
          >
            <CategoryCard category={categories[0]} />
          </StaircaseCard>
          <StaircaseCard
            colIndex={1}
            revealed={revealed}
            baseDelay={0.05}
            className="col-start-2 row-start-1 min-h-0"
          >
            <CategoryCard category={categories[1]} />
          </StaircaseCard>
          <StaircaseCard
            colIndex={2}
            revealed={revealed}
            baseDelay={0.05}
            className="col-start-3 row-span-2 row-start-1 min-h-0"
          >
            <CategoryCard category={categories[2]} />
          </StaircaseCard>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{
              y: { duration: 0.8, delay: 0.28, ease: VAUREN_EASE },
              opacity: { duration: 0.28, delay: 0.28, ease: "easeOut" },
            }}
            className="col-start-2 row-start-2 w-full"
          >
            <PillButton
              href={cta.href}
              label={cta.label}
              variant="white"
              fullWidth
              centerLabel
            />
          </motion.div>
        </div>

        {/* Mobile: compact swipe row with left-to-right staircase wave + button below */}
        <div className="mt-4 flex min-h-0 flex-1 flex-col md:hidden">
          <div className="no-scrollbar -mx-3 flex max-h-[66dvh] min-h-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto px-3 sm:-mx-4 sm:px-4">
            {categories.map((category, i) => (
              <StaircaseCard
                key={category.id}
                colIndex={i}
                revealed={revealed}
                isMobile
                baseDelay={0.05}
                className="h-full w-[64vw] max-w-[270px] shrink-0 snap-start"
              >
                <CategoryCard category={category} />
              </StaircaseCard>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{
              y: { duration: 0.72, delay: 0.26, ease: VAUREN_EASE },
              opacity: { duration: 0.25, delay: 0.26, ease: "easeOut" },
            }}
            className="mt-4 w-full"
          >
            <PillButton
              href={cta.href}
              label={cta.label}
              variant="white"
              fullWidth
              centerLabel
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ category }: { category: CategoryShowcaseItem }) {
  return (
    <motion.div whileTap={{ scale: 0.98 }} className="h-full">
      <Link
        href={category.href}
        className="group relative block h-full w-full overflow-hidden rounded-[12px] ring-1 ring-pure-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <SafeImage
          src={category.image}
          alt={category.title}
          placeholderLabel={category.title}
          placeholderVariant="dark"
          className="h-full w-full"
          imgClassName="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-brown/92 via-dark-brown/25 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 lg:p-6">
          <div className="min-w-0">
            <h3 className="font-display text-xl font-semibold leading-tight text-pure-white sm:text-2xl">
              {category.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs text-pure-white/70 sm:text-[13px]">
              {category.subtitle}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pure-white shadow-md"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.45]" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
