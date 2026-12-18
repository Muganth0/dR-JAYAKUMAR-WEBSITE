import React from "react";
import { Phone, MessageCircle, MapPin, Clock, Landmark } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import { ClinicMapFrame } from "@/components/contact/ClinicMapFrame";
import { CLINIC_INFO } from "@/content/clinic";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Visit or contact Maadurai Siddha Maruthuva Nilayam at No. 158, N.M. Road, Behind Bhora Eye Hospital, Avadi, Chennai – 600054. Call +91 98416 76567, message on WhatsApp, or get Google Maps directions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Avadi, Chennai – 600054"
        title="Contact & Clinic Location"
        subtitle="Reach Maadurai Siddha Maruthuva Nilayam directly by phone, WhatsApp, or Google Maps directions."
        breadcrumb="Contact"
      />

      <section className="botanical-grain bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="space-y-6 lg:col-span-5">
              <BotanicalReveal className="border border-forest-green/15 bg-white/90 p-7 shadow-sm">
                <h2 className="font-serif text-3xl font-semibold text-forest-green">
                  Direct Clinic Actions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Call, message on WhatsApp, or{" "}
                  <a href="/book" className="font-semibold text-forest-green underline decoration-herbal-gold underline-offset-4">
                    send a visit request
                  </a>
                  . The clinic calls back to confirm your token.
                </p>

                <div className="mt-6">
                  <ContactActionGroup variant="light" />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                  {CLINIC_INFO.contact.whatsappNote}
                </p>
              </BotanicalReveal>

              <BotanicalReveal
                delay={0.08}
                className="space-y-5 border border-forest-green/15 bg-white/90 p-7 shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-herbal-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">
                      Clinic Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-forest">
                      {CLINIC_INFO.contact.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-forest-green/10 pt-4">
                  <Landmark
                    className="mt-1 h-5 w-5 shrink-0 text-herbal-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">
                      Nearby Landmarks
                    </h3>
                    <ul className="mt-1 space-y-1 text-sm text-ink-muted">
                      {CLINIC_INFO.contact.landmarks.map((lm) => (
                        <li key={lm}>{lm}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-forest-green/10 pt-4">
                  <Phone
                    className="mt-1 h-5 w-5 shrink-0 text-herbal-gold"
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">
                      Phone
                    </h3>
                    <p className="text-sm">
                      <span className="font-medium text-ink-forest">
                        Primary:{" "}
                      </span>
                      <a
                        href={CLINIC_INFO.contact.primaryPhoneHref}
                        className="font-semibold text-forest-green underline decoration-herbal-gold underline-offset-4"
                      >
                        {CLINIC_INFO.contact.primaryPhoneDisplay}
                      </a>
                    </p>
                    {CLINIC_INFO.contact.additionalPhoneVerified && (
                      <p className="text-sm text-ink-muted">
                        <span>Additional: </span>
                        <a
                          href={CLINIC_INFO.contact.additionalPhoneHref}
                          className="font-medium text-ink-forest hover:text-forest-green"
                        >
                          {CLINIC_INFO.contact.additionalPhoneDisplay}
                        </a>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-forest-green/10 pt-4">
                  <Clock
                    className="mt-1 h-5 w-5 shrink-0 text-herbal-gold"
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">
                      Consultation Hours
                    </h3>
                    <p className="text-sm text-ink-forest">
                      {CLINIC_INFO.hours.weekdays}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {CLINIC_INFO.hours.sunday}
                    </p>
                    {!CLINIC_INFO.hours.verified && (
                      <p className="text-xs text-earth-brown">
                        {CLINIC_INFO.hours.publicNote}
                      </p>
                    )}
                  </div>
                </div>
              </BotanicalReveal>
            </div>

            {/* Right Interactive Map */}
            <div className="space-y-6 lg:col-span-7">
              <ClinicMapFrame />

              <div className="border border-forest-green/15 bg-soft-sage/45 p-7">
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-1 h-5 w-5 shrink-0 text-forest-green"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-forest-green">
                      Privacy & Informational Communication
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      This website does not collect health records. A visit
                      request takes only a name, mobile number and preferred day,
                      and is deleted here once the clinic has it. Call Clinic and WhatsApp Us
                      open your own phone or messaging app; please avoid sharing
                      detailed medical history in a first message.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
