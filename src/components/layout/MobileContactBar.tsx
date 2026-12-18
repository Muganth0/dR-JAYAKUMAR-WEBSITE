"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone, MessageCircle, MapPin } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function MobileContactBar() {
  const pathname = usePathname();
  const { copy } = useLanguage();
  const onBookPage = pathname === "/book";
  return (
    <nav
      aria-label="Quick clinic contact"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-herbal-gold/25 bg-deep-botanical/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto max-w-md space-y-2">
        {/* The main action, large and first, so it is easy to see and press. */}
        {!onBookPage && (
          <Link
            href="/book"
            className="flex min-h-14 items-center justify-center gap-3 bg-herbal-gold px-4 py-3 text-lg font-bold text-deep-botanical shadow-[0_6px_20px_-8px_rgba(215,185,120,0.7)] active:scale-[0.99]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-deep-botanical text-herbal-gold">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{copy.bookAppointment}</span>
          </Link>
        )}
        <div className="grid grid-cols-3 gap-2">
          <a
            href={CLINIC_INFO.contact.primaryPhoneHref}
            className="flex min-h-11 items-center justify-center gap-1.5 border border-herbal-gold/50 bg-forest-green px-2 py-2.5 text-sm font-semibold text-warm-ivory"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={CLINIC_INFO.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-1.5 border border-herbal-gold/40 bg-forest-green px-2 py-2.5 text-sm font-medium text-warm-ivory"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={CLINIC_INFO.contact.directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-1.5 border border-soft-sage/30 px-2 py-2.5 text-sm font-medium text-soft-sage"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Directions</span>
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
