import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import {
  ContactActionGroup,
  PageHeroBanner,
} from "@/components/ui/MotionPrimitives";
import { BotanicalPlate } from "@/components/ui/BotanicalPlate";
import { getPublicPlants, getPublicPlantBySlug } from "@/content/plants";
import { createPageMetadata } from "@/lib/seo";

// Only published entries are pre-rendered; any other slug (including
// unpublished entries) returns 404 and is never generated or indexed.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicPlants().map((plant) => ({ slug: plant.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plant = getPublicPlantBySlug(slug);
  if (!plant) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }
  return createPageMetadata({
    title: `${plant.commonName} (${plant.botanicalName})`,
    description: `${plant.commonName} — ${plant.tamilName}. Educational botanical entry in Nature's Pharmacy.`,
    path: `/natures-pharmacy/${plant.slug}`,
    noindex: plant.publicationStatus !== "Published",
    ...(plant.image
      ? { image: { url: plant.image.src, width: 1200, height: 896, alt: plant.image.alt } }
      : {}),
  });
}

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = getPublicPlantBySlug(slug);

  if (!plant) {
    notFound();
  }

  return (
    <>
      <PageHeroBanner
        eyebrow={`${plant.category} · ${plant.plantFamily}`}
        title={plant.commonName}
        subtitle={`${plant.botanicalName} · ${plant.tamilName}`}
        breadcrumb={plant.commonName}
        parent={{ label: "Nature's Pharmacy", href: "/natures-pharmacy" }}
      />

      <section className="bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/natures-pharmacy"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-green hover:text-earth-brown"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Nature&apos;s Pharmacy</span>
            </Link>
            {plant.publicationStatus !== "Published" && (
              <span className="bg-clay px-3.5 py-1 text-xs font-semibold text-warm-ivory">
                Local preview · {plant.publicationStatus}
              </span>
            )}
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-herbal-gold/40 bg-deep-botanical shadow-lg">
                {plant.image ? (
                  <Image
                    src={plant.image.src}
                    alt={plant.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                ) : (
                  <BotanicalPlate variant={plant.category} label="Photograph pending" />
                )}
              </div>

              <dl className="mt-6 space-y-3 border border-forest-green/15 bg-white/90 p-6 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-herbal-green">
                    Botanical Name
                  </dt>
                  <dd className="mt-0.5 italic text-forest-green">
                    {plant.botanicalName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-herbal-green">
                    Tamil Name
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink-forest">
                    {plant.tamilName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-herbal-green">
                    Plant Family
                  </dt>
                  <dd className="mt-0.5 text-ink-forest">{plant.plantFamily}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-herbal-green">
                    Parts Traditionally Referenced
                  </dt>
                  <dd className="mt-0.5 text-ink-forest">
                    {plant.partsTraditionallyUsed.join(", ")}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="border border-forest-green/15 bg-white/90 p-7">
                <h2 className="font-serif text-2xl font-semibold text-forest-green">
                  Traditional Context
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {plant.traditionalContext}
                </p>
              </div>

              <div className="border border-forest-green/15 bg-white/90 p-7">
                <h2 className="font-serif text-2xl font-semibold text-forest-green">
                  Preparation Traditions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {plant.preparationTraditions}
                </p>
              </div>

              <div className="border border-earth-brown/25 bg-paper p-7">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-earth-brown"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-earth-brown">
                      Safety & Educational Notice
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-forest">
                      {plant.safetyInformation}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-forest-green/15 bg-white/90 p-7">
                <div className="flex items-start gap-3">
                  <BookOpen
                    className="mt-0.5 h-5 w-5 shrink-0 text-herbal-green"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-forest-green">
                      Sources & References
                    </h2>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink-muted">
                      {plant.sources.map((src) => (
                        <li key={src}>{src}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-deep-botanical p-8 text-warm-ivory sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">
              Consult the Clinic Directly
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-soft-sage/90">
              Individual traditional formulations are discussed only in person
              with the practitioner. Reach us by phone, WhatsApp, or directions.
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
