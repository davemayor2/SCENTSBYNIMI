"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { brandMeta, contactLink, navLinks } from "@/data/homeData";
import { LUXURY_EASE } from "@/lib/motion";

interface NavbarProps {
  /** Optional parent route to highlight in accent color (e.g. on `/products/[slug]`) */
  activeHref?: string;
}

export function Navbar({ activeHref }: NavbarProps = {}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const isActiveRoute = (href: string) => {
    if (activeHref) return activeHref === href;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b-[0.5px] border-b-[rgba(0,0,0,0.17)] bg-cream/90 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_20px_rgba(51,30,17,0.04)]" : ""
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-3 sm:h-[72px] sm:px-4 lg:px-5"
        >
          {/* Left: Brand Logo + Wordmark */}
          <Link
            href="/"
            className="group flex min-h-[44px] items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Scents by Nimi Home"
          >
            {!logoFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={brandMeta.logoPath}
                alt={brandMeta.name}
                onError={() => setLogoFailed(true)}
                className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
              />
            ) : null}
            <span className="font-display text-sm font-semibold tracking-[0.16em] text-pure-black sm:text-[15px]">
              {brandMeta.name}
            </span>
          </Link>

          {/* Center: Desktop Links */}
          <ul className="hidden items-center gap-7 md:flex lg:gap-9">
            {navLinks.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-[44px] items-center text-[13px] transition-colors duration-200 hover:text-accent lg:text-sm ${
                      active
                        ? "font-semibold text-accent"
                        : "font-medium text-dark-brown/85"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Desktop Contact */}
          <div className="hidden items-center md:flex">
            <Link
              href={contactLink.href}
              aria-current={isActiveRoute(contactLink.href) ? "page" : undefined}
              className={`inline-flex min-h-[44px] items-center rounded-full px-3 text-[13px] transition-colors duration-200 hover:text-accent lg:text-sm ${
                isActiveRoute(contactLink.href)
                  ? "font-semibold text-accent"
                  : "font-medium text-dark-brown"
              }`}
            >
              {contactLink.label}
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dark-brown/12 bg-pure-white/60 text-dark-brown transition-colors hover:bg-pure-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </motion.button>
        </nav>
      </header>

      {/* Mobile Slide-Over Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" id="mobile-nav-drawer">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-dark-brown/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: LUXURY_EASE }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-[360px] flex-col justify-between bg-cream px-6 pb-8 pt-5 shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between border-b border-dark-brown/10 pb-4">
                  <span className="font-display text-sm font-semibold tracking-[0.16em] text-pure-black">
                    {brandMeta.name}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-dark-brown/12 bg-pure-white/80 text-dark-brown"
                  >
                    <X className="h-5 w-5" strokeWidth={1.8} />
                  </motion.button>
                </div>

                <ul className="mt-6 flex flex-col gap-1.5">
                  {[...navLinks, contactLink].map((item, idx) => {
                    const active = isActiveRoute(item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.06 + idx * 0.045,
                          duration: 0.4,
                          ease: LUXURY_EASE,
                        }}
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={`group flex min-h-[52px] items-center justify-between rounded-xl px-3 font-display text-2xl font-semibold transition-colors hover:bg-dark-brown/5 hover:text-accent ${
                            active ? "text-accent" : "text-dark-brown"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight
                            className={`h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent ${
                              active ? "text-accent" : "text-dark-brown/40"
                            }`}
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="space-y-3 border-t border-dark-brown/10 pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-dark-brown/55">
                  {brandMeta.city} • Online Store
                </p>
                <a
                  href={brandMeta.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-dark-brown px-5 text-sm font-medium text-pure-white transition-colors hover:bg-[#472A18]"
                >
                  <MessageCircle className="h-4 w-4 text-accent" />
                  <span>Order on WhatsApp ({brandMeta.whatsappDisplay})</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
