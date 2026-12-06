"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, MapPin, ShieldAlert, ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function BotanicalReveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <BotanicalReveal
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <div
        className={`inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] ${
          isDark ? "text-herbal-gold" : "text-herbal-green"
        }`}
      >
        <span className="inline-block h-px w-7 bg-herbal-gold" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl ${
          isDark ? "text-warm-ivory" : "text-forest-green"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-soft-sage/90" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </BotanicalReveal>
  );
}

interface ContactActionGroupProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Strictly renders ONLY the three allowed direct contact actions:
 * Call Clinic, WhatsApp Us, and Get Directions.
 */
export function ContactActionGroup({
  variant = "light",
  compact = false,
  className = "",
}: ContactActionGroupProps) {
  const isDark = variant === "dark";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={CLINIC_INFO.contact.primaryPhoneHref}
        className={`group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ${
          compact ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-sm sm:text-base"
        } ${
          isDark
            ? "bg-herbal-gold text-deep-botanical hover:bg-[#e5ca8c] shadow-[0_10px_30px_-10px_rgba(215,185,120,0.45)]"
            : "bg-forest-green text-warm-ivory hover:bg-deep-botanical shadow-[0_12px_28px_-10px_rgba(18,61,42,0.45)]"
        }`}
      >
        <Phone className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
        <span>Call Clinic</span>
      </a>

      <a
        href={CLINIC_INFO.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center gap-2 rounded-full border font-medium transition-all duration-300 ${
          compact ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-sm sm:text-base"
        } ${
          isDark
            ? "border-herbal-gold/45 bg-forest-green/45 text-warm-ivory hover:border-herbal-gold hover:bg-forest-green/80"
            : "border-forest-green/25 bg-white/80 text-forest-green hover:border-forest-green hover:bg-soft-sage/45"
        }`}
      >
        <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>

      <a
        href={CLINIC_INFO.contact.directionsHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center gap-2 rounded-full border font-medium transition-all duration-300 ${
          compact ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-sm sm:text-base"
        } ${
          isDark
            ? "border-soft-sage/30 text-soft-sage hover:border-herbal-gold/70 hover:text-herbal-gold"
            : "border-earth-brown/30 text-earth-brown hover:border-earth-brown hover:bg-earth-brown/5"
        }`}
      >
        <MapPin className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
        <span>Get Directions</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
      </a>
    </div>
  );
}

interface VerificationFlagProps {
  label?: string;
  detail: string;
  theme?: "light" | "dark";
}

export function VerificationFlag({
  label = "Pending Clinic Approval",
  detail,
  theme = "light",
}: VerificationFlagProps) {
  const isDark = theme === "dark";
  return (
    <div
      className={`inline-flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
        isDark
          ? "border-herbal-gold/30 bg-deep-botanical/70 text-soft-sage/90"
          : "border-earth-brown/25 bg-[#FBF8F1] text-earth-brown"
      }`}
    >
      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-herbal-gold" aria-hidden="true" />
      <span>
        <strong className={isDark ? "text-herbal-gold" : "text-earth-brown"}>
          {label}:
        </strong>{" "}
        {detail}
      </span>
    </div>
  );
}

export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-deep-botanical pt-28 pb-16 text-warm-ivory sm:pt-36 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0 vein-pattern opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-herbal-green/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-herbal-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-soft-sage/75">
          <Link href="/" className="transition-colors hover:text-herbal-gold">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-herbal-gold">{breadcrumb}</span>
        </nav>

        <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-herbal-gold">
          <span className="inline-block h-px w-7 bg-herbal-gold" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-warm-ivory sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-soft-sage/90 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
