"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

interface PillButtonProps {
  href: string;
  label: string;
  variant?: "white" | "outline" | "dark";
  className?: string;
  fullWidth?: boolean;
  centerLabel?: boolean;
  external?: boolean;
}

export function PillButton({
  href,
  label,
  variant = "white",
  className = "",
  fullWidth = false,
  centerLabel = false,
  external = false,
}: PillButtonProps) {
  const baseStyles = `group inline-flex min-h-[48px] items-center justify-between rounded-full py-1.5 text-sm font-medium tracking-[0.01em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
    centerLabel ? "gap-3 px-1.5" : "gap-6 pl-6 pr-1.5"
  }`;

  const variantStyles = {
    white:
      "bg-pure-white text-pure-black hover:bg-cream shadow-[0_8px_24px_rgba(51,30,17,0.16)]",
    outline:
      "bg-transparent text-pure-white border border-pure-white/60 hover:border-pure-white",
    dark: "bg-dark-brown text-pure-white hover:bg-[#472A18]",
  }[variant];

  // Primary white pills: outer circle dark brown -> accent on hover; inner circle accent -> white & grows
  // Outline / dark pills: outer circle stays white; inner accent circle grows (colors unchanged)
  const outerCircle =
    variant === "white"
      ? "bg-dark-brown transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-accent"
      : "bg-pure-white";

  const innerCircle =
    variant === "white"
      ? "h-2.5 w-2.5 rounded-full bg-accent transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.45] group-hover:bg-pure-white"
      : "h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.45]";

  const wrapperClass = fullWidth ? "block w-full" : "inline-block";

  const content = (
    <motion.span
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variantStyles} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {centerLabel && <span aria-hidden="true" className="h-9 w-9 shrink-0" />}
      <span
        className={`whitespace-nowrap ${centerLabel ? "flex-1 text-center" : ""}`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${outerCircle}`}
      >
        <span className={innerCircle} />
      </span>
    </motion.span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={wrapperClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={wrapperClass}>
      {content}
    </Link>
  );
}
