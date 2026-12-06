import React from "react";
import { Quote, ShieldAlert } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
  VerificationFlag,
} from "@/components/ui/MotionPrimitives";
import {
  EXPERIENCES_INTEGRITY_NOTICE,
  PATIENT_EXPERIENCES,
} from "@/content/testimonials";
import { CLINIC_INFO } from "@/content/clinic";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Experiences",
  description:
    "Carefully presented patient experiences from Maadurai Siddha Maruthuva Nilayam source records, flagged for consent verification and clinical integrity.",
  path: "/patient-experiences",
});

export default function PatientExperiencesPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Care Reflections & Moderation Policy"
        title="Patient Experiences"
        subtitle="Individual care experiences supplied in the clinic reference document, presented responsibly without exaggerated claims."
        breadcrumb="Patient Experiences"
      />

      <section className="bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {/* Clinical Integrity & Moderation Policy */}
          <div className="rounded-3xl border border-earth-brown/25 bg-[#FBF8F1] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-1 h-5 w-5 shrink-0 text-earth-brown"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <h2 className="font-serif text-2xl font-semibold text-forest-green">
                  {EXPERIENCES_INTEGRITY_NOTICE.headline}
                </h2>
                <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
                  {EXPERIENCES_INTEGRITY_NOTICE.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-herbal-gold"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Supplied Experiences */}
          <div className="grid gap-6 md:grid-cols-3">
            {PATIENT_EXPERIENCES.map((exp, idx) => (
              <BotanicalReveal
                key={exp.id}
                delay={idx * 0.08}
                className="flex flex-col justify-between rounded-3xl border border-forest-green/15 bg-white/90 p-7 shadow-sm"
              >
                <div>
                  <Quote
                    className="h-7 w-7 text-herbal-gold"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-herbal-green">
                    {exp.concernArea}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-green">
                    {exp.personLabel}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {exp.summary}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-forest-green/10 pt-4">
                  <p className="text-xs leading-relaxed text-earth-brown">
                    {exp.sourceNote}
                  </p>
                  <span className="inline-block rounded-full border border-earth-brown/30 bg-[#FBF8F1] px-3 py-1 text-[11px] font-medium text-earth-brown">
                    {exp.verificationStatus}
                  </span>
                </div>
              </BotanicalReveal>
            ))}
          </div>

          <div className="flex justify-center">
            <VerificationFlag
              label="Rating & Review Reference"
              detail={`${CLINIC_INFO.ratingsReference.summary}. ${CLINIC_INFO.ratingsReference.statusNote}`}
            />
          </div>

          <div className="rounded-3xl bg-deep-botanical p-8 text-warm-ivory sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">
              Direct Clinic Contact
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soft-sage/90">
              For clinic timings or directions to our Avadi location, please
              reach out directly.
            </p>
            <div className="mt-6">
              <ContactActionGroup variant="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
