import React from "react";
import { Phone, MessageCircle, MapPin, Clock, Landmark } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
  VerificationFlag,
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
              <BotanicalReveal className="rounded-3xl border border-forest-green/15 bg-white/90 p-7 shadow-sm">
                <h2 className="font-serif text-3xl font-semibold text-forest-green">
                  Direct Clinic Actions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  This website is strictly informational and does not provide
                  online appointment booking or forms. Please use the verified
                  channels below to reach the clinic directly.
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
                className="space-y-5 rounded-3xl border border-forest-green/15 bg-white/90 p-7 shadow-sm"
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
                      Phone Numbers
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
                    <p className="text-sm text-ink-muted">
                      <span>Additional: </span>
                      <a
                        href={CLINIC_INFO.contact.additionalPhoneHref}
                        className="font-medium text-ink-forest hover:text-forest-green"
                      >
                        {CLINIC_INFO.contact.additionalPhoneDisplay}
                      </a>
                    </p>
                    <VerificationFlag
                      label="Confirm Reception Line"
                      detail={CLINIC_INFO.contact.additionalPhoneNote}
                    />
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
                    <VerificationFlag
                      label="Confirm Timings"
                      detail={CLINIC_INFO.hours.confirmationNote}
                    />
                  </div>
                </div>
              </BotanicalReveal>
            </div>

            {/* Right Interactive Map */}
            <div className="space-y-6 lg:col-span-7">
              <ClinicMapFrame />

              <div className="rounded-3xl border border-forest-green/15 bg-soft-sage/45 p-7">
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
                      This website collects zero patient health records,
                      appointment requests, or personal medical histories. Using
                      Call Clinic or WhatsApp Us connects you directly through
                      your own device&apos;s phone or messaging app.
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
