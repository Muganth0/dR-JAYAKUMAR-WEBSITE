import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import {
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import {
  TREATMENT_CATEGORIES,
  getTreatmentBySlug,
} from "@/content/treatments";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return TREATMENT_CATEGORIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return createPageMetadata({
      title: "Treatment Not Found",
      description: "Treatment category overview.",
      path: "/treatments",
    });
  }
  return createPageMetadata({
    title: treatment.title,
    description: treatment.overview,
    path: `/treatments/${treatment.slug}`,
  });
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  return (
    <>
      <PageHeroBanner
        eyebrow={`Category ${treatment.code} · Traditional Care`}
        title={treatment.title}
        subtitle={treatment.tagline}
        breadcrumb={treatment.shortTitle}
      />

      <section className="bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest-green hover:text-earth-brown"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Treatments</span>
          </Link>

          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-herbal-gold/40 bg-deep-botanical shadow-lg">
            <Image
              src={treatment.image}
              alt={treatment.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-forest-green/15 bg-white/90 p-7">
              <h2 className="font-serif text-2xl font-semibold text-forest-green">
                Supplied Care Focus Areas
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-forest">
                {treatment.focusAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-herbal-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-forest-green/15 bg-white/90 p-7">
              <h2 className="font-serif text-2xl font-semibold text-forest-green">
                Traditional Clinic Approach
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                {treatment.traditionalApproach.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-herbal-green"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-earth-brown/25 bg-[#FBF8F1] p-6 text-sm leading-relaxed text-earth-brown">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-herbal-gold" aria-hidden="true" />
              <p>
                <strong>Medical Guidance Note:</strong> {treatment.guidanceNote}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-deep-botanical p-8 text-warm-ivory sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">
              Contact the Clinic Directly
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soft-sage/90">
              Speak with the clinic team for consultation timings and location
              guidance.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <ContactActionGroup variant="dark" />
              {treatment.relatedTherapyHref && (
                <Link
                  href={treatment.relatedTherapyHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-herbal-gold hover:underline"
                >
                  <span>Explore Related Section</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
