import React from "react";
import { ShieldCheck } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import {
  EXPERIENCES_POLICY,
  getPublishedExperiences,
} from "@/content/testimonials";
import { createPageMetadata } from "@/lib/seo";

const published = getPublishedExperiences();

export const metadata = createPageMetadata({
  title: "Patient Experiences",
  description:
    "How Maadurai Siddha Maruthuva Nilayam publishes patient experiences: only genuine, consented and patient-approved accounts.",
  path: "/patient-experiences",
  // An empty policy-only page is not useful in search results.
  noindex: published.length === 0,
});

export default function PatientExperiencesPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Consent first"
        title="Patient Experiences"
        subtitle="Experiences are shared here only when they are genuine and the patient has approved the wording and given consent to publish."
        breadcrumb="Patient Experiences"
      />

      <section className="botanical-grain bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
          {published.length > 0 ? (
            <div className="grid gap-12 md:grid-cols-2">
              {published.map((exp, idx) => (
                <BotanicalReveal key={exp.id} delay={idx * 0.08}>
                  <figure className="border-t border-herbal-gold/60 pt-8">
                    <blockquote className="font-serif text-2xl italic leading-snug text-forest-green sm:text-3xl">
                      “{exp.approvedQuote}”
                    </blockquote>
                    <figcaption className="mt-5 text-sm text-ink-muted">
                      {exp.publicAttribution} · {exp.concernArea}
                    </figcaption>
                  </figure>
                </BotanicalReveal>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl" role="status">
              <h2 className="font-serif text-headline font-medium text-forest-green">
                No experiences are published yet
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                The clinic is confirming permission and exact wording with patients
                before any experience appears here. Unverified reviews are never
                published.
              </p>
            </div>
          )}

          <div className="grid gap-10 border-t border-forest-green/15 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow inline-flex items-center gap-3 text-herbal-green">
                <ShieldCheck className="h-4 w-4 text-herbal-gold" aria-hidden="true" />
                Publishing policy
              </p>
              <h2 className="mt-4 font-serif text-3xl font-medium text-forest-green">
                {EXPERIENCES_POLICY.headline}
              </h2>
            </div>
            <ol className="space-y-6 lg:col-span-8">
              {EXPERIENCES_POLICY.points.map((point, i) => (
                <li key={point} className="flex gap-5 text-base leading-relaxed text-ink-muted">
                  <span className="font-serif text-lg italic text-earth-brown" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-deep-botanical p-8 text-warm-ivory sm:p-12">
            <h2 className="font-serif text-3xl font-medium">Speak with the clinic</h2>
            <p className="mt-2 max-w-2xl text-sm text-soft-sage/90">
              For timings or directions to the Avadi clinic, contact us directly.
            </p>
            <div className="mt-7">
              <ContactActionGroup variant="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
