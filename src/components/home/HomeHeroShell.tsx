"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowDown, MapPin, Phone } from "lucide-react";
import {
  IntroController,
  ReplayIntroButton,
} from "@/components/intro/SeedToTreeIntro";
import { CLINIC_INFO } from "@/content/clinic";
import { getGsap, MOTION_QUERIES } from "@/lib/gsap";

const HEADLINE: Array<{ word: string; accent?: boolean }> = [
  { word: "The" },
  { word: "wisdom" },
  { word: "of" },
  { word: "nature.", accent: true },
  { word: "The" },
  { word: "art" },
  { word: "of" },
  { word: "traditional" },
  { word: "healing.", accent: true },
];

/**
 * Cinematic photographic hero.
 * - Clinic identity, location and Call action are real text, visible at once.
 * - Word-by-word colour reveal plays once on load (never hides text).
 * - Scroll pushes the landscape closer (zoom + parallax), desktop and mobile,
 *   disabled entirely for reduced-motion users.
 */
function CinematicHero({ onReplay }: { onReplay: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERIES.motion, () => {
      videoRef.current?.play().catch(() => {});

      // Word colour reveal (load). Words start dim but readable.
      gsap.fromTo(
        section.querySelectorAll("[data-hero-word]"),
        { color: "rgba(220, 231, 215, 0.38)" },
        {
          color: (_i: number, el: Element) =>
            (el as HTMLElement).dataset.accent ? "#E8D9B0" : "#F4F0E5",
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.11,
          delay: 0.25,
        }
      );

      // Scroll-driven landscape zoom + parallax.
      gsap.to(mediaRef.current, {
        scale: 1.16,
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(contentRef.current, {
        yPercent: -10,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
    });

    mm.add(MOTION_QUERIES.reduce, () => {
      videoRef.current?.pause();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-deep-botanical text-warm-ivory"
    >
      {/* Painted landscape layer */}
      <div ref={mediaRef} className="absolute inset-0 -z-10 origin-[50%_70%] will-change-transform">
        {/* Muted, looping hero video. Plays only with motion allowed; otherwise shows the poster frame. */}
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-[60%_center] [filter:saturate(0.9)_contrast(1.04)]"
          poster="/videos/hero-poster.jpg"
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/videos/hero-1080.webm" type="video/webm" />
          <source src="/videos/hero-1080.mp4" type="video/mp4" />
        </video>
      </div>
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,28,20,0.82)_0%,rgba(8,28,20,0.45)_38%,rgba(8,28,20,0.55)_68%,rgba(12,40,28,0.96)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,28,20,0.78)_0%,rgba(8,28,20,0.25)_60%,transparent_100%)]"
        aria-hidden="true"
      />

      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-32 pb-10 sm:px-6 sm:pb-14 lg:px-8"
      >
        <h1 id="hero-heading" className="max-w-5xl">
          <span className="eyebrow block text-herbal-gold">
            {CLINIC_INFO.name}
          </span>{" "}
          <span className="mt-5 block font-serif text-display font-medium tracking-[-0.015em]">
            {HEADLINE.map(({ word, accent }, i) => (
              <React.Fragment key={`${word}-${i}`}>
                <span
                  data-hero-word=""
                  data-accent={accent ? "1" : undefined}
                  className={accent ? "italic text-champagne" : "text-warm-ivory"}
                >
                  {word}
                </span>
                {i < HEADLINE.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-soft-sage/90 sm:text-lg">
          {CLINIC_INFO.heroSubheadline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={CLINIC_INFO.contact.primaryPhoneHref}
            className="inline-flex items-center gap-2.5 bg-herbal-gold px-7 py-3.5 text-sm font-semibold text-deep-botanical transition-colors hover:bg-champagne"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Clinic · {CLINIC_INFO.contact.primaryPhoneDisplay}</span>
          </a>
          <Link
            href="/treatments"
            className="group inline-flex items-center gap-2 border border-warm-ivory/35 px-6 py-3.5 text-sm font-medium text-warm-ivory transition-colors hover:border-herbal-gold hover:text-herbal-gold"
          >
            <span>Explore Treatments</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <ReplayIntroButton onClick={onReplay} />
        </div>

        {/* Identity strip — essential information, never animated away */}
        <div className="mt-12 grid gap-5 border-t border-warm-ivory/15 pt-6 text-sm text-soft-sage/85 sm:grid-cols-3">
          <p>
            <span className="eyebrow block text-herbal-gold/80">Established</span>
            <span className="mt-1.5 block">{CLINIC_INFO.servingPhrase}</span>
          </p>
          <p className="flex flex-col">
            <span className="eyebrow block text-herbal-gold/80">Location</span>
            <span className="mt-1.5 flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-herbal-gold" aria-hidden="true" />
              <span>{CLINIC_INFO.contact.addressLine}, Avadi, Chennai – 600054</span>
            </span>
          </p>
          <p>
            <span className="eyebrow block text-herbal-gold/80">Lead Practitioner</span>
            <span className="mt-1.5 block">{CLINIC_INFO.practitioner.name}</span>
          </p>
        </div>

        <a
          href="#philosophy"
          className="mt-8 hidden items-center gap-2 self-start text-xs uppercase tracking-[0.22em] text-soft-sage/70 transition-colors hover:text-herbal-gold sm:inline-flex"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}

export function HomeHeroShell() {
  return (
    <IntroController>
      {(openReplay) => <CinematicHero onReplay={openReplay} />}
    </IntroController>
  );
}
