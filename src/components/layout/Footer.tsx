"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function Footer() {
  const year = new Date().getFullYear();
  const { copy, navLabel } = useLanguage();

  return (
    <footer className="relative overflow-hidden bg-night-botanical text-warm-ivory">
      <div className="pointer-events-none absolute inset-0 vein-pattern opacity-25" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-28 sm:px-6 md:pb-12 lg:px-8">
        {/* Statement row */}
        <div className="grid gap-12 border-b border-herbal-gold/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-herbal-gold">{CLINIC_INFO.servingPhrase}</p>
            <p className="mt-5 font-serif text-headline font-medium text-warm-ivory">
              Rooted in nature. Guided by knowledge.{" "}
              <span className="italic text-champagne">Dedicated to care.</span>
            </p>
          </div>
          <div className="flex flex-col justify-end gap-3 lg:col-span-5 lg:items-end">
            <a
              href={CLINIC_INFO.contact.primaryPhoneHref}
              className="inline-flex items-center gap-2.5 bg-herbal-gold px-6 py-3.5 text-sm font-semibold text-deep-botanical transition-colors hover:bg-champagne"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {copy.callClinic} · {CLINIC_INFO.contact.primaryPhoneDisplay}
            </a>
            <div className="flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-herbal-gold/35 px-5 py-3 text-sm text-warm-ivory transition-colors hover:border-herbal-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {copy.whatsapp}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={CLINIC_INFO.contact.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-soft-sage/25 px-5 py-3 text-sm text-soft-sage transition-colors hover:border-herbal-gold hover:text-herbal-gold"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {copy.directions}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-herbal-gold/50 bg-black">
                <Image
                  src={CLINIC_INFO.practitioner.logoSrc}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-2xl text-warm-ivory">{CLINIC_INFO.name}</p>
                <p className="text-xs tracking-wide text-soft-sage/70">
                  Led by {CLINIC_INFO.practitioner.name}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-soft-sage/75">
              Traditional Siddha, Ayurveda and naturopathic care on N.M. Road, Avadi.
              This website is informational only — there is no online booking.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="eyebrow text-herbal-gold">{copy.areasOfCare === "சிகிச்சைப் பிரிவுகள்" ? "ஆராயுங்கள்" : "Explore"}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1">
              {CLINIC_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-soft-sage/85 transition-colors hover:text-herbal-gold">
                    {navLabel(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6 text-sm text-soft-sage/85 lg:col-span-4">
            <div>
              <h2 className="eyebrow text-herbal-gold">{copy.address}</h2>
              <p className="mt-4 leading-relaxed">{CLINIC_INFO.contact.fullAddress}</p>
            </div>
            <div>
              <h2 className="eyebrow text-herbal-gold">{copy.timings}</h2>
              <p className="mt-4">{CLINIC_INFO.hours.weekdays}</p>
              <p>{CLINIC_INFO.hours.sunday}</p>
              {!CLINIC_INFO.hours.verified && (
                <p className="mt-1 text-xs text-soft-sage/60">{CLINIC_INFO.hours.publicNote}</p>
              )}
            </div>
            {CLINIC_INFO.contact.additionalPhoneVerified && (
              <div>
                <h2 className="eyebrow text-herbal-gold">Additional line</h2>
                <a href={CLINIC_INFO.contact.additionalPhoneHref} className="mt-4 inline-block hover:text-herbal-gold">
                  {CLINIC_INFO.contact.additionalPhoneDisplay}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Disclaimer + legal */}
        <div className="border-t border-herbal-gold/15 pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-soft-sage/65">
            <strong className="font-semibold text-soft-sage/85">Medical disclaimer: </strong>
            {CLINIC_INFO.disclaimer}
          </p>
          <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-soft-sage/55 sm:flex-row">
            <p>
              © {year} {CLINIC_INFO.name}, Avadi, Chennai.
            </p>
            <p>{CLINIC_INFO.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

