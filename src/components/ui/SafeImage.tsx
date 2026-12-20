"use client";

import React, { useEffect, useRef, useState } from "react";
import { useImageRegistry } from "@/components/providers/AppProviders";

export interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  placeholderLabel?: string;
  placeholderSublabel?: string;
  placeholderVariant?: "warm" | "dark" | "minimal";
  priority?: boolean;
}

/**
 * Reusable image wrapper that renders a tasteful brand-styled placeholder card
 * matching the exact container aspect ratio whenever a local file has not been
 * dropped into `public/images/` yet or fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  placeholderLabel,
  placeholderSublabel,
  placeholderVariant = "warm",
  priority = false,
}: SafeImageProps) {
  const registry = useImageRegistry();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);

  const isKnownMissing =
    registry !== null && src.startsWith("/images/") && !registry.has(src);
  const shouldShowImage = Boolean(src) && !isKnownMissing && !hasError;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src, shouldShowImage]);

  const placeholderTheme =
    placeholderVariant === "dark"
      ? "bg-gradient-to-br from-[#472B19] via-[#331E11] to-[#211209] text-white/70"
      : placeholderVariant === "minimal"
        ? "bg-gradient-to-br from-[#E9DED6] via-[#E2D4CA] to-[#D8C7BA] text-dark-brown/55"
        : "bg-gradient-to-br from-[#EFE3DA] via-[#E7D8CC] to-[#DEC9BA] text-dark-brown/60";

  return (
    <div
      className={`relative overflow-hidden select-none ${placeholderTheme} ${className}`}
    >
      {/* Styled brand placeholder whenever image is absent or errors */}
      {!shouldShowImage && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <div
            className={`pointer-events-none absolute inset-3 rounded-[inherit] border ${
              placeholderVariant === "dark"
                ? "border-white/10"
                : "border-dark-brown/8"
            }`}
          />

          {placeholderVariant !== "minimal" && (
            <>
              <span
                className={`font-display text-[11px] tracking-[0.22em] uppercase ${
                  placeholderVariant === "dark"
                    ? "text-white/40"
                    : "text-dark-brown/35"
                }`}
              >
                SCENTS BY NIMI
              </span>
              {placeholderLabel && (
                <span
                  className={`mt-1.5 font-display text-sm leading-tight sm:text-base ${
                    placeholderVariant === "dark"
                      ? "text-white/80"
                      : "text-dark-brown/75"
                  }`}
                >
                  {placeholderLabel}
                </span>
              )}
              {placeholderSublabel && (
                <span
                  className={`mt-1 text-[11px] font-medium tracking-wide ${
                    placeholderVariant === "dark"
                      ? "text-accent/80"
                      : "text-dark-brown/45"
                  }`}
                >
                  {placeholderSublabel}
                </span>
              )}
            </>
          )}
        </div>
      )}

      {shouldShowImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
