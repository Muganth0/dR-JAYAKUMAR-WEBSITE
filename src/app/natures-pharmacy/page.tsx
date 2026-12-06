import React from "react";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";
import { PharmacyExplorer } from "@/components/botanical/PharmacyExplorer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Nature's Pharmacy",
  description:
    "Explore the educational botanical directory of Maadurai Siddha Maruthuva Nilayam across leaves, roots, flowers, seeds, bark, and fruits.",
  path: "/natures-pharmacy",
});

export default function NaturesPharmacyPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Interactive Botanical Directory"
        title="Nature's Pharmacy"
        subtitle="Discover the botanical heritage of leaves, roots, flowers, seeds, bark, and fruits referenced in traditional Siddha and Ayurvedic knowledge."
        breadcrumb="Nature's Pharmacy"
      />

      <section className="botanical-grain bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PharmacyExplorer />
        </div>
      </section>
    </>
  );
}
