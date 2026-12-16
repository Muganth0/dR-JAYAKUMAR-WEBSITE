MethodException: 
Line |
   2 |  … rmacy/page.tsx'); $s=$s.Replace(([char]13+[char]10),[char]10); [Conso …
     |                      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot convert argument "oldChar", with value: "
", for "Replace" to type "System.Char": "Cannot convert value "
" to type "System.Char". Error: "String must be exactly one character long.""
import React from "react";
import { ShieldAlert } from "lucide-react";
import { PageHeroBanner } from "@/components/ui/MotionPrimitives";
import { PharmacyExplorer } from "@/components/botanical/PharmacyExplorer";
import { CategoryPhoto } from "@/components/botanical/CategoryPhoto";
import { HorizontalRail } from "@/components/motion/HorizontalRail";
import {
  BOTANICAL_CATEGORIES,
  BOTANICAL_CATEGORY_NOTES,
  getPublicPlants,
} from "@/content/plants";
import { isContentPreviewEnabled } from "@/content/publication";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Nature's Pharmacy",
  description:
    "An educational botanical directory from Maadurai Siddha Maruthuva Nilayam, Avadi, introducing the leaves, roots, flowers, seeds, bark and fruits described in traditional Siddha texts.",
  path: "/natures-pharmacy",
});

export default function NaturesPharmacyPage() {
  const plants = getPublicPlants();
  const preview = isContentPreviewEnabled();

  return (
    <>
      <PageHeroBanner
        eyebrow="Educational botanical directory"
        title="Nature's Pharmacy"
        subtitle="The botanical heritage of leaves, roots, flowers, seeds, bark and fruits described in traditional Siddha and Ayurvedic knowledge."
        breadcrumb="Nature's Pharmacy"
      />

      <section className="botanical-grain bg-warm-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 border-l-2 border-herbal-gold bg-paper p-6 sm:p-7">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-earth-brown" aria-hidden="true" />
            <div className="space-y-2 text-sm leading-relaxed text-ink-muted">
              <p className="font-semibold text-forest-green">Educational information only</p>
              <p>
                Nothing in this directory is a recommendation to prepare or take
                any plant. Suitability depends on the individual and must be
                assessed in person by a qualified practitioner. Plants can interact
                with medicines and health conditions.
              </p>
              {preview && (
                <p className="font-semibold text-clay">
                  Reviewer preview is on: unpublished entries are visible locally only.
                </p>
              )}
            </div>
          </div>

          {plants.length > 0 ? (
            <PharmacyExplorer plants={plants} />
          ) : (
            <div>
              <div className="max-w-3xl">
                <h2 className="font-serif text-headline font-medium text-forest-green">
                  Plant profiles are under practitioner review
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  Each plant profile — its names, traditional context, references and
                  photograph — is published only after the clinic&apos;s practitioner
                  has reviewed and approved it. Until then, here are the six plant
                  parts that traditional Siddha texts describe.
                </p>
              </div>
            </div>
          )}
        </div>

        {plants.length === 0 && (
          <HorizontalRail label="Plant parts gallery" className="mt-4">
            {BOTANICAL_CATEGORIES.map((cat) => (
              <div key={cat} className="w-[72vw] max-w-[340px] sm:w-[300px]">
                <CategoryPhoto category={cat} theme="light" />
                <h3 className="mt-5 font-serif text-2xl text-forest-green">{cat}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {BOTANICAL_CATEGORY_NOTES[cat]}
                </p>
              </div>
            ))}
          </HorizontalRail>
        )}
      </section>
    </>
  );
}
