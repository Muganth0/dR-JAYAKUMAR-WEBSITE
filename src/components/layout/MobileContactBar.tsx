"use client";

import React from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

export function MobileContactBar() {
  return (
    <nav
      aria-label="Quick clinic contact"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-herbal-gold/25 bg-deep-botanical/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CLINIC_INFO.contact.primaryPhoneHref}
          className="flex items-center justify-center gap-1.5 bg-herbal-gold px-3 py-2.5 text-xs font-semibold text-deep-botanical"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Call Clinic</span>
        </a>
        <a
          href={CLINIC_INFO.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 border border-herbal-gold/40 bg-forest-green px-3 py-2.5 text-xs font-medium text-warm-ivory"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href={CLINIC_INFO.contact.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 border border-soft-sage/30 px-3 py-2.5 text-xs font-medium text-soft-sage"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Directions</span>
          <span className="sr-only">(opens Google Maps in a new tab)</span>
        </a>
      </div>
    </nav>
  );
}
