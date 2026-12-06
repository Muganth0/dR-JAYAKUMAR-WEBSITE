"use client";

import React from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

export function MobileContactBar() {
  return (
    <div
      aria-label="Quick clinic contact actions"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-herbal-gold/25 bg-deep-botanical/95 px-3 py-2.5 backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CLINIC_INFO.contact.primaryPhoneHref}
          className="flex items-center justify-center gap-1.5 rounded-full bg-herbal-gold px-3 py-2.5 text-xs font-semibold text-deep-botanical"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Call Clinic</span>
        </a>
        <a
          href={CLINIC_INFO.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full border border-herbal-gold/40 bg-forest-green px-3 py-2.5 text-xs font-medium text-warm-ivory"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={CLINIC_INFO.contact.directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full border border-soft-sage/30 px-3 py-2.5 text-xs font-medium text-soft-sage"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
