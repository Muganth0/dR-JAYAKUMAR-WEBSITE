import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BotanicalEntry } from "@/content/plants";
import { BotanicalPlate } from "@/components/ui/BotanicalPlate";

/**
 * Editorial botanical card. Shows a plant-specific photograph only when one
 * exists; otherwise a generic plant-part plate (never a borrowed image).
 * Unpublished entries can only reach this card in local reviewer preview, and
 * are then clearly watermarked.
 */
export function PlantCard({
  plant,
  theme = "dark",
}: {
  plant: BotanicalEntry;
  theme?: "dark" | "light";
}) {
  const isDark = theme === "dark";
  const unpublished = plant.publicationStatus !== "Published";

  return (
    <Link
      href={`/natures-pharmacy/${plant.slug}`}
      className="group block w-[72vw] max-w-[340px] sm:w-[300px]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-forest-green">
        {plant.image ? (
          <Image
            src={plant.image.src}
            alt={plant.image.alt}
            fill
            sizes="(max-width: 640px) 72vw, 300px"
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <BotanicalPlate variant={plant.category} tone={isDark ? "forest" : "ivory"} label="Photograph pending" />
        )}
        <span className="absolute top-3 left-3 bg-deep-botanical/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-herbal-gold">
          {plant.category}
        </span>
        {unpublished && (
          <span className="absolute top-3 right-3 bg-clay px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-warm-ivory">
            Preview · {plant.publicationStatus}
          </span>
        )}
      </div>
      <p className={`mt-5 text-sm ${isDark ? "text-herbal-gold" : "text-earth-brown"}`}>{plant.tamilName}</p>
      <h3 className={`mt-1 font-serif text-2xl ${isDark ? "text-warm-ivory" : "text-forest-green"}`}>
        {plant.commonName}
      </h3>
      <p className={`text-sm italic ${isDark ? "text-soft-sage/75" : "text-ink-muted"}`}>{plant.botanicalName}</p>
      <span
        className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
          isDark ? "text-herbal-gold" : "text-forest-green"
        }`}
      >
        Botanical notes
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
