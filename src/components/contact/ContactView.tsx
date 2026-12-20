"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ContactPageData, SupportIconKey } from "@/data/contactData";
import { SafeImage } from "@/components/ui/SafeImage";
import { ContactForm } from "@/components/contact/ContactForm";
import { LUXURY_EASE } from "@/lib/motion";

const iconMap: Record<
  SupportIconKey,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  mail: Mail,
  phone: Phone,
  mapPin: MapPin,
  clock: Clock,
};

interface ContactViewProps {
  data: ContactPageData;
}

export function ContactView({ data }: ContactViewProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { header, supportCard, formCard } = data;

  return (
    <section
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1680px] overflow-x-clip px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:pb-28 lg:px-12 lg:pt-16"
    >
      {/* 1. Left-Aligned Page Header */}
      <header className="border-b border-dark-brown/12 pb-8 sm:pb-10">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-[11px] font-medium uppercase tracking-[0.14em] text-dark-brown/65 sm:text-xs"
        >
          {header.eyebrow}
        </motion.p>

        <motion.h1
          id="contact-heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: LUXURY_EASE }}
          className="mt-3 font-display text-[clamp(2.85rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-dark-brown"
        >
          {header.headingLine1}
          <br />
          {header.headingLine2}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
          className="mt-5 max-w-[540px] text-sm leading-relaxed text-dark-brown/75 sm:text-[15px]"
        >
          {header.description}
        </motion.p>
      </header>

      {/* 2. Two-Column Contact Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Card — Dark Brown Customer Support */}
        <motion.aside
          aria-label="Customer support details"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.25, ease: LUXURY_EASE }}
          className="flex flex-col justify-between rounded-[12px] bg-dark-brown p-6 text-pure-white sm:p-8 lg:col-span-5"
        >
          <div>
            <p className="text-sm font-medium text-pure-white/75">
              {supportCard.title}
            </p>

            <ul className="mt-6 space-y-5">
              {supportCard.items.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <li key={item.id} className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pure-white/20 text-pure-white"
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </span>

                    <div className="min-w-0 pt-0.5">
                      <p className="text-xs font-medium text-pure-white/65">
                        {item.label}
                      </p>

                      {item.href ? (
                        <motion.a
                          whileTap={{ scale: 0.98 }}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={
                            item.external ? "noopener noreferrer" : undefined
                          }
                          className="mt-0.5 inline-block break-words text-sm font-medium leading-snug text-pure-white transition-colors duration-200 hover:text-accent sm:text-[15px]"
                        >
                          {item.value}
                        </motion.a>
                      ) : (
                        <p className="mt-0.5 text-sm font-medium leading-snug text-pure-white sm:text-[15px]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom Landscape Perfume Flat-Lay */}
          <div className="mt-8 overflow-hidden rounded-[12px] ring-1 ring-pure-white/10">
            <SafeImage
              src={supportCard.image}
              alt={supportCard.imageAlt}
              placeholderLabel="SCENTS BY NIMI"
              placeholderVariant="dark"
              className="aspect-[16/10] w-full rounded-[inherit]"
              imgClassName="object-cover object-center"
            />
          </div>
        </motion.aside>

        {/* Right Card — White Message Form */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.35, ease: LUXURY_EASE }}
          className="lg:col-span-7"
        >
          <ContactForm copy={formCard} />
        </motion.div>
      </div>
    </section>
  );
}
