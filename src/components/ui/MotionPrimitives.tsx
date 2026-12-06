"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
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
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  id,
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
      <p
        className={`eyebrow inline-flex items-center gap-3 ${
          isDark ? "text-herbal-gold" : "text-herbal-green"
        }`}
      >
        <span className="inline-block h-px w-8 bg-herbal-gold" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2
        id={id}
        className={`mt-4 font-serif text-headline font-medium tracking-[-0.01em] ${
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
        className={`group inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 ${
          compact ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-sm sm:text-base"
        } ${
          isDark
            ? "bg-herbal-gold text-deep-botanical hover:bg-champagne"
            : "bg-forest-green text-warm-ivory hover:bg-deep-botanical"
        }`}
      >
        <Phone className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
        <span>Call Clinic</span>
      </a>

      <a
        href={CLINIC_INFO.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center gap-2 border font-medium transition-all duration-300 ${
          compact ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-sm sm:text-base"
        } ${
          isDark
            ? "border-herbal-gold/45 bg-forest-green/45 text-warm-ivory hover:border-herbal-gold hover:bg-forest-green/80"
            : "border-forest-green/25 bg-white/80 text-forest-green hover:border-forest-green hover:bg-soft-sage/45"
        }`}
      >
        <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
        <span>WhatsApp Us</span>
        <span className="sr-only">(opens WhatsApp in a new tab)</span>
      </a>

      <a
        href={CLINIC_INFO.contact.directionsHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center gap-2 border font-medium transition-all duration-300 ${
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
        <span className="sr-only">(opens Google Maps in a new tab)</span>
      </a>
    </div>
  );
}

export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  parent,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
  parent?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-deep-botanical pt-32 pb-16 text-warm-ivory sm:pt-40 sm:pb-24">
      <div
        className="pointer-events-none absolute inset-0 vein-pattern opacity-40"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-soft-sage/75">
            <li>
              <Link href="/" className="transition-colors hover:text-herbal-gold">
                Home
              </Link>
            </li>
            {parent && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={parent.href} className="transition-colors hover:text-herbal-gold">
                    {parent.label}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-herbal-gold">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <p className="eyebrow inline-flex items-center gap-3 text-herbal-gold">
          <span className="inline-block h-px w-8 bg-herbal-gold" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>

        <h1 className="mt-5 max-w-5xl font-serif text-display font-medium tracking-[-0.015em] text-warm-ivory">
          {title}
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-soft-sage/90 sm:text-lg">
          {subtitle}
        </p>
      </div>
      <div className="hairline absolute right-0 bottom-0 left-0" aria-hidden="true" />
    </section>
  );
}
