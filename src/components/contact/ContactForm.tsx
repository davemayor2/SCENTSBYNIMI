"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Loader2, MessageCircle } from "lucide-react";
import type { ContactPageData } from "@/data/contactData";
import { LUXURY_EASE } from "@/lib/motion";

interface FormValues {
  fullName: string;
  email: string;
  orderNumber: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  orderNumber: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClass =
  "w-full min-h-[46px] rounded-[8px] border bg-cream px-3.5 py-2.5 text-base text-dark-brown placeholder:text-dark-brown/45 outline-none transition-colors duration-200 focus:border-accent focus:ring-2 focus:ring-accent/25 sm:text-sm";

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please let us know what your message is about.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please share a little more detail (at least 10 characters).";
  }

  return errors;
}

interface ContactFormProps {
  copy: ContactPageData["formCard"];
}

export function ContactForm({ copy }: ContactFormProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted">("idle");
  const [submittedName, setSubmittedName] = useState("");

  const handleChange =
    (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = e.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (errors[field]) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          return updated;
        });
      }
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    // TODO: Connect this handler to a real backend API route (e.g. POST /api/contact)
    // or a form delivery service (Resend, Formspree, Web3Forms, etc.) with `values`.
    await new Promise((resolve) => setTimeout(resolve, 650));

    setSubmittedName(values.fullName.trim().split(/\s+/)[0] || "");
    setStatus("submitted");
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus("idle");
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-[12px] border border-dark-brown/5 bg-pure-white p-6 shadow-[0_14px_38px_rgba(51,30,17,0.04)] sm:p-8 lg:p-10">
      <AnimatePresence mode="wait">
        {status === "submitted" ? (
          <motion.div
            key="contact-success"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="my-auto flex flex-col items-start py-8 sm:py-12"
            role="status"
            aria-live="polite"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-dark-brown text-pure-white">
              <Check className="h-5 w-5 text-accent" strokeWidth={2.5} />
            </span>

            <h2 className="mt-5 font-display text-[clamp(2rem,3.4vw,2.6rem)] font-semibold leading-tight text-dark-brown">
              {submittedName
                ? `Thank you, ${submittedName}.`
                : copy.successTitle}
            </h2>

            <p className="mt-3 max-w-[480px] text-sm leading-relaxed text-dark-brown/75 sm:text-[15px]">
              {copy.successBody}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleReset}
                className="group inline-flex min-h-[48px] items-center justify-between gap-5 rounded-full bg-dark-brown py-1.5 pl-6 pr-1.5 text-sm font-medium text-pure-white transition-colors duration-300 hover:bg-[#472A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{copy.resetLabel}</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pure-white"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.45]" />
                </span>
              </motion.button>

              <motion.a
                whileTap={{ scale: 0.98 }}
                href={copy.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-dark-brown/20 px-6 text-sm font-medium text-dark-brown transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <MessageCircle className="h-4 w-4 text-accent" strokeWidth={2} />
                <span>{copy.whatsappCtaLabel}</span>
              </motion.a>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="contact-form-body"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
          >
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.45rem)] font-semibold leading-[1.08] text-pure-black">
              {copy.heading}
            </h2>
            <p className="mt-2 max-w-[520px] text-sm leading-relaxed text-dark-brown/70 sm:text-[14.5px]">
              {copy.description}
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="contact-full-name"
                  className="mb-1.5 block text-xs font-medium text-dark-brown sm:text-[13px]"
                >
                  Full Name
                </label>
                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={handleChange("fullName")}
                  placeholder="Jane Doe"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "contact-full-name-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.fullName ? "border-accent" : "border-transparent"
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="contact-full-name-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-accent"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-dark-brown sm:text-[13px]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange("email")}
                  placeholder="jane@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.email ? "border-accent" : "border-transparent"
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-accent"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Order Number (Optional) */}
              <div>
                <label
                  htmlFor="contact-order-number"
                  className="mb-1.5 block text-xs font-medium text-dark-brown sm:text-[13px]"
                >
                  Order Number (Optional)
                </label>
                <input
                  id="contact-order-number"
                  name="orderNumber"
                  type="text"
                  value={values.orderNumber}
                  onChange={handleChange("orderNumber")}
                  placeholder="SBN-10234"
                  className={`${inputBaseClass} border-transparent`}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-dark-brown sm:text-[13px]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={handleChange("subject")}
                  placeholder="How can we help?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                  className={`${inputBaseClass} ${
                    errors.subject ? "border-accent" : "border-transparent"
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-accent"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Your Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-dark-brown sm:text-[13px]"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={handleChange("message")}
                  placeholder="Tell us a little more about what you’re looking for..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={`${inputBaseClass} min-h-[140px] resize-y py-3 ${
                    errors.message ? "border-accent" : "border-transparent"
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-accent"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Pill Button */}
              <div className="pt-1 sm:col-span-2">
                <motion.button
                  type="submit"
                  disabled={status === "submitting"}
                  whileTap={status === "submitting" ? undefined : { scale: 0.98 }}
                  className="group inline-flex min-h-[48px] items-center justify-between gap-6 rounded-full bg-dark-brown py-1.5 pl-6 pr-1.5 text-sm font-medium tracking-[0.01em] text-pure-white transition-colors duration-300 hover:bg-[#472A18] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>
                    {status === "submitting"
                      ? copy.submittingLabel
                      : copy.submitLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pure-white"
                  >
                    {status === "submitting" ? (
                      <Loader2 className="h-4 w-4 animate-spin text-dark-brown" />
                    ) : (
                      <span className="h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.45]" />
                    )}
                  </span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
