"use client";

import React, { useState } from "react";
import { MapPin, ArrowUpRight, Map as MapIcon } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

/**
 * Click-to-load map.
 * The address card and the external "Get Directions" link are always present,
 * so directions never depend on the iframe loading (iframe onError does not
 * fire for blocked or failed embeds). The Google embed is only requested when
 * the visitor asks for it — faster pages and no third-party request by default.
 */
export function ClinicMapFrame() {
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="overflow-hidden border border-forest-green/20 bg-paper">
      <div className="relative h-[320px] w-full bg-soft-sage/50 sm:h-[400px]">
        {showMap ? (
          <iframe
            title={`Google Maps view of the address of ${CLINIC_INFO.name}, Avadi`}
            src={CLINIC_INFO.contact.mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#e6eedf_0%,#dce7d7_55%,#cfdcc8_100%)] p-8 text-center">
            <MapPin className="h-10 w-10 text-forest-green" aria-hidden="true" />
            <p className="mt-3 font-serif text-2xl font-medium text-forest-green">
              {CLINIC_INFO.name}
            </p>
            <p className="mt-1 max-w-md text-sm text-ink-muted">
              {CLINIC_INFO.contact.fullAddress}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={CLINIC_INFO.contact.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest-green px-5 py-3 text-sm font-medium text-warm-ivory hover:bg-deep-botanical"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
              <button
                type="button"
                onClick={() => setShowMap(true)}
                className="inline-flex items-center gap-2 border border-forest-green/30 px-5 py-3 text-sm font-medium text-forest-green hover:border-forest-green"
              >
                <MapIcon className="h-4 w-4" aria-hidden="true" />
                <span>Show map here</span>
              </button>
            </div>
            <p className="mt-4 max-w-sm text-xs text-ink-muted">
              Showing the map loads content from Google.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-forest-green/10 p-5 sm:flex-row sm:items-center">
        <p className="text-xs leading-relaxed text-ink-muted">
          {CLINIC_INFO.contact.mapPinVerified ? null : CLINIC_INFO.contact.mapPublicNote}
        </p>
        <a
          href={CLINIC_INFO.contact.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 bg-forest-green px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-warm-ivory transition-colors hover:bg-deep-botanical"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
