import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import { TREATMENT_CATEGORIES } from "@/content/treatments";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Treatments",
  description:
    "Explore the four traditional healthcare categories at Maadurai Siddha Maruthuva Nilayam: Bone & Joint Care, ENT & Respiratory Wellness, External Therapies, and Siddha & Naturopathy Internal Medicine.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Traditional Healthcare Categories"
        title="Treatments & Areas of Care"
        subtitle="Informational overview of the four clinical focus areas practiced at Maadurai Siddha Maruthuva Nilayam in Avadi."
        breadcrumb="Treatments"
      />

      <section className="bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-earth-brown/25 bg-[#FBF8F1] p-5 text-sm leading-relaxed text-earth-brown">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-herbal-gold" aria-hidden="true" />
              <p>
                <strong>Educational Overview:</strong> Treatment categories below
                describe traditional supportive approaches practiced at the clinic.
                They do not imply guaranteed cures and do not substitute for
                emergency medical care, surgery, or necessary hospital treatment.
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {TREATMENT_CATEGORIES.map((category, idx) => (
              <BotanicalReveal
                key={category.slug}
                delay={idx * 0.08}
                className="group flex flex-col overflow-hidden rounded-3xl border border-forest-green/15 bg-white/90 shadow-sm transition-all hover:border-herbal-gold"
              >
                <div className="relative aspect-[16/9] bg-deep-botanical">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-botanical/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-deep-botanical/85 px-3.5 py-1 text-xs font-semibold tracking-widest text-herbal-gold">
                    CATEGORY {category.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-serif text-3xl font-semibold text-forest-green">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {category.overview}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-forest-green/10 pt-4 text-sm text-ink-forest">
                    {category.focusAreas.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-herbal-gold"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-forest-green/10 pt-5">
                    <Link
                      href={`/treatments/${category.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-forest-green px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-warm-ivory transition-colors hover:bg-deep-botanical"
                    >
                      <span>View Educational Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {category.relatedTherapyHref && (
                      <Link
                        href={category.relatedTherapyHref}
                        className="text-xs font-semibold text-earth-brown underline decoration-herbal-gold underline-offset-4 hover:text-forest-green"
                      >
                        Related Traditions
                      </Link>
                    )}
                  </div>
                </div>
              </BotanicalReveal>
            ))}
          </div>

          <div className="rounded-3xl bg-deep-botanical p-8 text-warm-ivory sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">
              Have Questions About In-Person Consultation?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soft-sage/90">
              Reach the clinic directly by phone, WhatsApp, or visit N.M. Road,
              Avadi using Google Maps directions.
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
