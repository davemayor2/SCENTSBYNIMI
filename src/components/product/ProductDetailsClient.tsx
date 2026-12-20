"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import {
  formatNaira,
  type ProductDetailRecord,
} from "@/data/allProducts";
import type { CatalogProduct } from "@/data/perfumesData";
import { CardVideo } from "@/components/catalog/CardVideo";
import { SafeImage } from "@/components/ui/SafeImage";
import { CatalogStaircaseGrid } from "@/components/catalog/CatalogStaircaseGrid";
import { LUXURY_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

const WHATSAPP_NUMBER = "2349071290789";

interface ProductDetailsClientProps {
  product: ProductDetailRecord;
  relatedProducts: CatalogProduct[];
}

export function ProductDetailsClient({
  product,
  relatedProducts,
}: ProductDetailsClientProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(
    product.defaultSizeIndex
  );
  const [guideOpen, setGuideOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState(
    `https://scentsbynimi.com/products/${product.slug}`
  );

  const activeSize =
    product.sizeOptions[selectedSizeIndex] ?? product.sizeOptions[0];
  const formattedPrice = formatNaira(activeSize.price);

  useEffect(() => {
    setSelectedSizeIndex(product.defaultSizeIndex);
  }, [product.slug, product.defaultSizeIndex]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, [product.slug]);

  useEffect(() => {
    if (!guideOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGuideOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [guideOpen]);

  // TODO: Replace this WhatsApp pre-filled order link with a live cart/checkout action
  // (e.g. `addToCart({ productId: product.id, size: activeSize.label, price: activeSize.price })`)
  // when e-commerce cart state & Paystack checkout are added.
  const whatsappOrderText = [
    `Hello Scents by Nimi, I'd like to order:`,
    `• Product: ${product.name}`,
    `• Size: ${activeSize.label}`,
    `• Price: ${formattedPrice}`,
    `• Link: ${pageUrl}`,
  ].join("\n");

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappOrderText
  )}`;

  return (
    <div className="w-full overflow-x-clip">
      <div className="mx-auto w-full max-w-[1680px] px-4 pt-5 sm:px-6 sm:pt-7 lg:px-12">
        {/* 1. Breadcrumb Strip */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="mb-6 sm:mb-8"
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-dark-brown/60 sm:text-[13px]">
            <li>
              <Link
                href="/"
                className="uppercase tracking-[0.08em] transition-colors hover:text-accent"
              >
                Shop
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-dark-brown/40" />
            </li>
            <li>
              <Link
                href={product.categoryHref}
                className="transition-colors hover:text-accent"
              >
                {product.categoryLabel}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-dark-brown/40" />
            </li>
            <li
              aria-current="page"
              className="truncate font-medium text-dark-brown"
            >
              {product.name}
            </li>
          </ol>
        </motion.nav>

        {/* 2. Main Two-Column Product Section */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — SINGLE Media Frame ONLY (strictly 12px radius, sticky on desktop) */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 14, scale: 1.02 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, ease: LUXURY_EASE }}
            className="w-full lg:sticky lg:top-24 lg:col-span-7"
          >
            <div className="relative aspect-[3/4] max-h-[70dvh] w-full overflow-hidden rounded-[12px] bg-[#D8D8D8] ring-1 ring-dark-brown/8 lg:aspect-[4/4.6] lg:max-h-[calc(100vh-140px)]">
              {product.videoSrc ? (
                <CardVideo
                  src={product.videoSrc}
                  poster={product.posterSrc}
                  label={`${product.name} — ${product.subtitle}`}
                  eagerPlay
                />
              ) : (
                <SafeImage
                  src={product.imageSrc ?? ""}
                  alt={`${product.name} — ${product.subtitle}`}
                  priority
                  placeholderLabel={product.name}
                  placeholderSublabel={formattedPrice}
                  placeholderVariant="warm"
                  className="h-full w-full rounded-[inherit]"
                  imgClassName="object-cover object-center"
                />
              )}
            </div>
          </motion.div>

          {/* Right Column — Product Info & Purchase Controls */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="flex flex-col lg:col-span-5 lg:pt-1"
          >
            {/* Subtle Badge Pill */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-dark-brown/12 bg-pure-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-dark-brown">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                {product.badge}
              </span>
            </div>

            {/* Product Title (H1) */}
            <h1 className="mt-3.5 font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-pure-black">
              {product.name}
            </h1>

            {/* Italic Sensory Tagline */}
            <p className="mt-2 font-hero-accent text-base italic leading-relaxed text-dark-brown/75 sm:text-[17px]">
              {product.tagline}
            </p>

            {/* Price Row */}
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-dark-brown/10 pb-5">
              <p className="text-xl font-semibold tabular-nums text-pure-black sm:text-2xl">
                {formattedPrice}
              </p>
              <span className="text-xs font-medium text-dark-brown/60">
                Authentic blend • Lagos dispatch
              </span>
            </div>

            {/* Editorial Description */}
            <p className="mt-5 text-sm leading-relaxed text-dark-brown/80 sm:text-[14.5px]">
              {product.description}
            </p>

            {/* Scent Notes / Profile Row */}
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-brown/55">
                Scent Notes
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-dark-brown">
                {product.scentProfile.map((note, idx) => (
                  <React.Fragment key={note}>
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-accent"
                      >
                        •
                      </span>
                    )}
                    <span>{note}</span>
                  </React.Fragment>
                ))}
              </p>
            </div>

            {/* Size / Volume Selector Row */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-brown/55">
                  Size
                </span>
                <button
                  type="button"
                  onClick={() => setGuideOpen(true)}
                  className="min-h-[36px] text-[11px] font-medium uppercase tracking-[0.1em] text-dark-brown/75 underline decoration-dark-brown/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Size &amp; Layering Guide
                </button>
              </div>

              <div
                role="radiogroup"
                aria-label="Select bottle size"
                className="mt-2.5 flex flex-wrap gap-2.5"
              >
                {product.sizeOptions.map((option, idx) => {
                  const isActive = idx === selectedSizeIndex;
                  return (
                    <motion.button
                      key={option.label}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedSizeIndex(idx)}
                      className={`min-h-[44px] rounded-full border px-5 text-xs font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "border-dark-brown bg-dark-brown text-pure-white shadow-[0_6px_18px_rgba(51,30,17,0.16)]"
                          : "border-dark-brown/25 bg-transparent text-dark-brown hover:border-dark-brown"
                      }`}
                    >
                      {option.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTA Button — Order via WhatsApp */}
            <div className="mt-7">
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[50px] w-full items-center justify-between gap-5 rounded-full bg-dark-brown py-1.5 pl-6 pr-1.5 text-sm font-medium tracking-[0.01em] text-pure-white shadow-[0_12px_28px_rgba(51,30,17,0.18)] transition-colors duration-300 hover:bg-[#472A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:min-w-[248px]"
              >
                <span>Order via WhatsApp</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pure-white text-dark-brown transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </motion.a>
            </div>

            {/* Delivery & Assurance Info Box (strictly 12px radius) */}
            <div className="mt-6 space-y-3 rounded-[12px] border border-dark-brown/12 bg-pure-white/80 p-4">
              <div className="flex items-start gap-3">
                <Truck
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-dark-brown/80"
                  strokeWidth={1.75}
                />
                <p className="text-xs leading-relaxed text-dark-brown/85 sm:text-[13px]">
                  Same-day Lagos dispatch &amp; swift nationwide delivery
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-dark-brown/80"
                  strokeWidth={1.75}
                />
                <p className="text-xs leading-relaxed text-dark-brown/85 sm:text-[13px]">
                  100% authentic, long-wearing fragrances &amp; pure oils
                </p>
              </div>
            </div>

            {/* PRODUCT DETAILS Bullet List */}
            <div className="mt-7 border-t border-dark-brown/10 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-brown/55">
                Product Details
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-dark-brown/80">
                {product.details.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* 3. You May Also Like. — 4-Column Related Products */}
        <section
          aria-labelledby="related-products-heading"
          className="mt-20 border-t border-dark-brown/10 pb-20 pt-14 md:mt-28 md:pb-28 md:pt-20"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-dark-brown/12 bg-pure-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-dark-brown">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                Complete the Scent
              </span>
              <h2
                id="related-products-heading"
                className="mt-3 font-display text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.06] text-pure-black"
              >
                You May Also Like.
              </h2>
            </div>

            <p className="max-w-[380px] text-sm leading-relaxed text-dark-brown/70 sm:text-[15px] md:text-right">
              Discover other scents and oils selected to layer effortlessly with
              this blend.
            </p>
          </motion.div>

          <CatalogStaircaseGrid products={relatedProducts} />
        </section>
      </div>

      {/* Lightweight Accessible Size & Layering Guide Modal */}
      <AnimatePresence>
        {guideOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              onClick={() => setGuideOpen(false)}
              className="absolute inset-0 bg-dark-brown/50 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: 10, scale: 0.98 }
              }
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="relative z-10 w-full max-w-[480px] rounded-[12px] border border-dark-brown/10 bg-cream p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-dark-brown/10 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Scents by Nimi Guide
                  </p>
                  <h3
                    id="size-guide-title"
                    className="mt-1 font-display text-2xl font-semibold text-pure-black"
                  >
                    Size &amp; Layering Guide
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGuideOpen(false)}
                  aria-label="Close size and layering guide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-brown/12 bg-pure-white text-dark-brown transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm text-dark-brown/85">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dark-brown">
                    Eau de Parfum &amp; Extraits
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-dark-brown/75 sm:text-[13px]">
                    <li>
                      <strong className="text-dark-brown">30ml:</strong> ~400
                      sprays (2–3 months of daily wear, travel-ready)
                    </li>
                    <li>
                      <strong className="text-dark-brown">50ml:</strong> ~700
                      sprays (4–6 months signature bottle)
                    </li>
                    <li>
                      <strong className="text-dark-brown">100ml:</strong> ~1,400
                      sprays (full-size dresser staple)
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dark-brown">
                    Concentrated Fragrance Oils
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-dark-brown/75 sm:text-[13px]">
                    <strong className="text-dark-brown">6ml / 12ml / 15ml:</strong>{" "}
                    Alcohol-free pulse-point oils—just 2–3 dabs on wrists and
                    neck last 10–14 hours.
                  </p>
                </div>

                <div className="rounded-[12px] bg-pure-white/80 p-3.5 ring-1 ring-dark-brown/8">
                  <p className="text-xs font-semibold text-dark-brown">
                    Nimi&apos;s Lagos Layering Tip
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-dark-brown/75">
                    Apply concentrated perfume oil onto moisturized skin first,
                    wait 30 seconds, then mist your Eau de Parfum over pulse
                    points and clothing for 12+ hours of effortless projection.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
