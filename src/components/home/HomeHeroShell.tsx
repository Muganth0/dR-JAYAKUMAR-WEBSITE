"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Sparkles } from "lucide-react";
import {
  IntroController,
  ReplayIntroButton,
} from "@/components/intro/SeedToTreeIntro";
import { CLINIC_INFO } from "@/content/clinic";

export function HomeHeroShell() {
  const prefersReduced = useReducedMotion();

  return (
    <IntroController>
      {(openReplay) => (
        <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-deep-botanical pt-28 pb-20 text-warm-ivory sm:pt-36 sm:pb-24">
          {/* Background Canopy Photography */}
          <div className="absolute inset-0">
            <Image
              src="/images/clinic/hero-canopy.jpg"
              alt="Sunlit medicinal neem and banyan tree canopy representing Maadurai Siddha Maruthuva Nilayam"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-50"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-deep-botanical/85 via-deep-botanical/65 to-deep-botanical"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-deep-botanical/90 via-deep-botanical/55 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                  className="inline-flex flex-wrap items-center gap-3 rounded-full border border-herbal-gold/35 bg-forest-green/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-herbal-gold backdrop-blur-md"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CLINIC_INFO.servingPhrase} · Avadi, Chennai</span>
                </motion.div>

                <motion.h1
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.08 }}
                  className="mt-6 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-warm-ivory sm:text-5xl lg:text-7xl"
                >
                  {CLINIC_INFO.heroHeadline}
                </motion.h1>

                <motion.p
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16 }}
                  className="mt-6 max-w-2xl text-base leading-relaxed text-soft-sage/95 sm:text-xl"
                >
                  {CLINIC_INFO.heroSubheadline}
                </motion.p>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.24 }}
                  className="mt-9 flex flex-wrap items-center gap-3.5"
                >
                  <Link
                    href="/treatments"
                    className="group inline-flex items-center gap-2 rounded-full bg-herbal-gold px-7 py-3.5 text-sm font-semibold text-deep-botanical shadow-[0_14px_34px_-12px_rgba(215,185,120,0.6)] transition-all duration-300 hover:bg-[#e5ca8c]"
                  >
                    <span>Explore Treatments</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={CLINIC_INFO.contact.primaryPhoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-herbal-gold/45 bg-forest-green/70 px-6 py-3.5 text-sm font-medium text-warm-ivory backdrop-blur-md transition-colors hover:border-herbal-gold hover:bg-forest-green"
                  >
                    <Phone className="h-4 w-4 text-herbal-gold" aria-hidden="true" />
                    <span>Call Clinic</span>
                  </a>

                  <ReplayIntroButton onClick={openReplay} />
                </motion.div>
              </div>

              {/* Right Sanctuary Identity Card */}
              <motion.aside
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.28 }}
                className="lg:col-span-4"
              >
                <div className="rounded-3xl border border-herbal-gold/35 bg-forest-green/80 p-6 backdrop-blur-xl sm:p-7">
                  <div className="flex items-center gap-3.5 border-b border-herbal-gold/20 pb-4">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-herbal-gold/70 bg-black shadow-md">
                      <Image
                        src={CLINIC_INFO.practitioner.logoSrc}
                        alt="Dr. D. Jayakumar Official Emblem Logo"
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <div>
                      <p className="font-serif text-xl font-semibold text-warm-ivory">
                        {CLINIC_INFO.practitioner.name}
                      </p>
                      <p className="text-xs text-herbal-gold/90">
                        {CLINIC_INFO.establishedYear} — Present
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-3 text-sm text-soft-sage/90">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-herbal-gold">
                        Healthcare Systems
                      </dt>
                      <dd className="mt-1">
                        {CLINIC_INFO.specializations.join(" · ")}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-herbal-gold">
                        Avadi Clinic Address
                      </dt>
                      <dd className="mt-1 flex items-start gap-2">
                        <MapPin
                          className="mt-1 h-4 w-4 shrink-0 text-herbal-gold"
                          aria-hidden="true"
                        />
                        <span>{CLINIC_INFO.contact.fullAddress}</span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-herbal-gold">
                        Primary Phone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={CLINIC_INFO.contact.primaryPhoneHref}
                          className="font-semibold text-warm-ivory hover:text-herbal-gold"
                        >
                          {CLINIC_INFO.contact.primaryPhoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>
      )}
    </IntroController>
  );
}
