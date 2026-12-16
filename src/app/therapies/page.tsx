import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import {
  BotanicalReveal,
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import { ConceptualMobilityPlate } from "@/components/ui/ConceptualMobilityPlate";
import { THERAPIES } from "@/content/therapies";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Therapies",
  description:
    "Informational guide to Thokkanam (therapeutic medicated oil massage), Vethu (herbal steam bath), and integrated pain-management and rehabilitation support at Maadurai Siddha Maruthuva Nilayam.",
  path: "/therapies",
});

export default function TherapiesPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Traditional External Therapies"
        title="Thokkanam, Vethu & Rehabilitation Support"
        subtitle="Non-invasive classical Siddha external therapies and supportive physical rehabilitation guidance."
        breadcrumb="Therapies"
      />

      <section className="bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="border border-earth-brown/25 bg-paper p-5 text-sm leading-relaxed text-earth-brown">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-herbal-gold" aria-hidden="true" />
              <p>
                <strong>Clinical Guidance Notice:</strong> External therapies are
                selected solely after individual clinical assessment. They are
                supportive care modalities and do not replace emergency trauma
                management or necessary surgical care.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            {THERAPIES.map((therapy, idx) => (
              <BotanicalReveal
                key={therapy.id}
                delay={idx * 0.08}
                className="overflow-hidden border border-forest-green/15 bg-white/90 shadow-sm"
              >
                <div id={therapy.id} className="grid items-stretch lg:grid-cols-12">
                  <div
                    className={`relative min-h-[260px] bg-deep-botanical lg:col-span-5 ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    {therapy.image ? (
                      <Image
                        src={therapy.image}
                        alt={therapy.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    ) : (
                      <ConceptualMobilityPlate />
                    )}
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-earth-brown">
                      {therapy.tamilContext}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
                      {therapy.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-herbal-green">
                      {therapy.subtitle}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-ink-muted">
                      {therapy.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-forest-green/10 pt-5 text-sm text-ink-forest">
                      {therapy.keyAspects.map((aspect) => (
                        <li key={aspect} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-herbal-gold"
                            aria-hidden="true"
                          />
                          <span>{aspect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </BotanicalReveal>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-6 bg-deep-botanical p-8 text-warm-ivory sm:p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold">
                Learn More or Speak with the Clinic
              </h2>
              <p className="mt-2 max-w-xl text-sm text-soft-sage/90">
                Contact us directly for clinic hours and location directions, or
                explore our four treatment categories.
              </p>
              <div className="mt-5">
                <ContactActionGroup variant="dark" />
              </div>
            </div>
            <Link
              href="/treatments"
              className="inline-flex shrink-0 items-center gap-2 self-start border border-herbal-gold/45 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-herbal-gold hover:bg-forest-green lg:self-center"
            >
              <span>View Treatments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

