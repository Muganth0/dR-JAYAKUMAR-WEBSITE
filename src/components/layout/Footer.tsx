import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

export function Footer() {
  return (
    <footer className="relative border-t border-herbal-gold/25 bg-forest-green text-warm-ivory">
      <div
        className="pointer-events-none absolute inset-0 vein-pattern opacity-25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-herbal-gold/65 bg-black shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                <Image
                  src={CLINIC_INFO.practitioner.logoSrc}
                  alt="Dr. D. Jayakumar DJ Emblem Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-warm-ivory">
                  {CLINIC_INFO.name}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-herbal-gold">
                  {CLINIC_INFO.practitioner.name} · {CLINIC_INFO.servingPhrase}
                </p>
              </div>
            </div>

            <p className="mt-5 font-serif text-xl italic text-herbal-gold/95">
              “{CLINIC_INFO.tagline}”
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-soft-sage/85">
              {CLINIC_INFO.aboutDirection}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={CLINIC_INFO.contact.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-herbal-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-deep-botanical transition-colors hover:bg-[#e5ca8c]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
              <a
                href={CLINIC_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-herbal-gold/40 bg-deep-botanical/60 px-4 py-2 text-xs font-medium uppercase tracking-wider text-warm-ivory transition-colors hover:border-herbal-gold"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={CLINIC_INFO.contact.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-soft-sage/30 px-4 py-2 text-xs font-medium uppercase tracking-wider text-soft-sage transition-colors hover:border-herbal-gold hover:text-herbal-gold"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-herbal-gold">
              Explore Clinic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLINIC_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-soft-sage/90 transition-colors hover:text-herbal-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-herbal-gold">
              Clinic Address & Hours
            </h3>
            <div className="mt-4 space-y-4 text-sm text-soft-sage/90">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-herbal-gold" aria-hidden="true" />
                <p className="leading-relaxed">{CLINIC_INFO.contact.fullAddress}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-herbal-gold" aria-hidden="true" />
                <div>
                  <a
                    href={CLINIC_INFO.contact.primaryPhoneHref}
                    className="font-medium text-warm-ivory hover:text-herbal-gold"
                  >
                    {CLINIC_INFO.contact.primaryPhoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-soft-sage/75">
                    Additional line: {CLINIC_INFO.contact.additionalPhoneDisplay} (pending active confirmation)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-herbal-gold" aria-hidden="true" />
                <div>
                  <p>{CLINIC_INFO.hours.weekdays}</p>
                  <p className="text-xs text-soft-sage/75">
                    {CLINIC_INFO.hours.sunday} (confirm current hours)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 border-t border-herbal-gold/20 pt-8">
          <div className="rounded-2xl border border-herbal-gold/20 bg-deep-botanical/65 p-5 text-xs leading-relaxed text-soft-sage/85">
            <strong className="font-semibold uppercase tracking-wider text-herbal-gold">
              Informational & Medical Disclaimer:{" "}
            </strong>
            {CLINIC_INFO.disclaimer}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-soft-sage/70 sm:flex-row sm:items-center">
            <p>
              © 1995–2026 {CLINIC_INFO.name}, Avadi, Chennai. Strictly informational website — no online appointment booking.
            </p>
            <p className="text-herbal-gold/85">{CLINIC_INFO.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
