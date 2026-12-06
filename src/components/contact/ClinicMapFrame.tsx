"use client";

import React, { useState } from "react";
import { MapPin, ArrowUpRight, ShieldAlert } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

export function ClinicMapFrame() {
  const [mapFailed, setMapFailed] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-forest-green/20 bg-white/85 shadow-[0_20px_50px_-28px_rgba(18,61,42,0.4)]">
      <div className="relative h-[320px] w-full bg-soft-sage/50 sm:h-[380px]">
        {!mapFailed ? (
          <iframe
            title="Location map for Maadurai Siddha Maruthuva Nilayam, Avadi"
            src={CLINIC_INFO.contact.mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onError={() => setMapFailed(true)}
            className="h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <MapPin className="h-10 w-10 text-forest-green" aria-hidden="true" />
            <p className="mt-3 font-serif text-2xl font-semibold text-forest-green">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1 max-w-md text-sm text-ink-muted">
              {CLINIC_INFO.contact.fullAddress}
            </p>
            <a
              href={CLINIC_INFO.contact.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest-green px-6 py-2.5 text-sm font-medium text-warm-ivory hover:bg-deep-botanical"
            >
              <span>Open Google Maps Directions</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-forest-green/10 bg-[#FBF8F1] p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-earth-brown">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-herbal-gold" aria-hidden="true" />
          <span>{CLINIC_INFO.contact.mapVerificationNote}</span>
        </div>
        <a
          href={CLINIC_INFO.contact.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest-green px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-warm-ivory transition-colors hover:bg-deep-botanical"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Get Directions</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
