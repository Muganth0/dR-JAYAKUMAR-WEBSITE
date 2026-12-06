"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, Leaf, ArrowRight, ShieldAlert } from "lucide-react";
import {
  BOTANICAL_CATEGORIES,
  BOTANICAL_PLANTS,
  type BotanicalCategory,
} from "@/content/plants";

export function PharmacyExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BotanicalCategory
  >("All");
  const [query, setQuery] = useState("");
  const prefersReduced = useReducedMotion();

  const filteredPlants = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOTANICAL_PLANTS.filter((plant) => {
      const matchesCat =
        selectedCategory === "All" || plant.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        plant.commonName.toLowerCase().includes(q) ||
        plant.botanicalName.toLowerCase().includes(q) ||
        plant.tamilName.toLowerCase().includes(q) ||
        plant.plantFamily.toLowerCase().includes(q) ||
        plant.partsTraditionallyUsed.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  const categories: Array<"All" | BotanicalCategory> = [
    "All",
    ...BOTANICAL_CATEGORIES,
  ];

  return (
    <div className="space-y-8">
      {/* Educational & Practitioner Review Banner */}
      <div className="rounded-2xl border border-earth-brown/25 bg-[#FBF8F1] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-earth-brown"
            aria-hidden="true"
          />
          <div className="space-y-1.5 text-sm leading-relaxed text-ink-forest">
            <p className="font-semibold text-forest-green">
              Educational Botanical Directory — Pending Practitioner Review
            </p>
            <p className="text-ink-muted">
              This directory introduces botanical specimens traditionally
              referenced in Siddha and Ayurvedic heritage. All entries are{" "}
              <strong className="text-earth-brown">
                educational only and not a substitute for individual medical
                advice
              </strong>
              . Preparation traditions, clinical references, and publication
              approvals are under review by a qualified practitioner.
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter botanical directory by plant part category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                  active
                    ? "text-warm-ivory"
                    : "border border-forest-green/20 bg-white/75 text-forest-green hover:border-forest-green/50"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "pharmacy-cat-pill"}
                    className="absolute inset-0 -z-0 rounded-full bg-forest-green"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:max-w-sm">
          <label htmlFor="botanical-search" className="sr-only">
            Search plants by common, botanical, or Tamil name
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-herbal-green"
            aria-hidden="true"
          />
          <input
            id="botanical-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search common, botanical, or Tamil name..."
            className="w-full rounded-full border border-forest-green/25 bg-white/90 py-2.5 pr-4 pl-11 text-sm text-ink-forest placeholder:text-ink-muted/70 focus:border-forest-green focus:outline-none"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filteredPlants.length === 0 ? (
        <div className="rounded-3xl border border-forest-green/15 bg-white/70 p-12 text-center">
          <Leaf className="mx-auto h-8 w-8 text-herbal-green/60" aria-hidden="true" />
          <p className="mt-3 font-serif text-2xl font-medium text-forest-green">
            No matching botanical entries found
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Try clearing your search or switching to &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-5 rounded-full bg-forest-green px-5 py-2 text-xs font-medium text-warm-ivory hover:bg-deep-botanical"
          >
            Reset Directory Filter
          </button>
        </div>
      ) : (
        <motion.div
          layout={!prefersReduced}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlants.map((plant) => (
              <motion.article
                key={plant.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-forest-green/15 bg-white/85 shadow-[0_14px_34px_-22px_rgba(18,61,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-herbal-gold/60"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-deep-botanical">
                  <Image
                    src={plant.image}
                    alt={plant.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-botanical/75 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-deep-botanical/85 px-3 py-1 text-[11px] font-medium text-herbal-gold backdrop-blur-md">
                      {plant.category}
                    </span>
                    <span className="rounded-full border border-herbal-gold/40 bg-forest-green/85 px-2.5 py-1 text-[10px] font-medium text-warm-ivory backdrop-blur-md">
                      {plant.publicationStatus}
                    </span>
                  </div>
                  <div className="absolute right-4 bottom-3 left-4">
                    <p className="text-xs font-medium text-herbal-gold">
                      {plant.tamilName}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-forest-green">
                      {plant.commonName}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-xs italic text-earth-brown">
                    {plant.botanicalName} · Family: {plant.plantFamily}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {plant.traditionalContext}
                  </p>

                  <div className="mt-4 border-t border-forest-green/10 pt-4">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-herbal-green">
                      Parts Traditionally Referenced
                    </p>
                    <p className="mt-1 text-xs text-ink-forest">
                      {plant.partsTraditionallyUsed.join(" · ")}
                    </p>
                  </div>

                  <Link
                    href={`/natures-pharmacy/${plant.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest-green transition-colors group-hover:text-earth-brown"
                  >
                    <span>View Botanical Profile</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
