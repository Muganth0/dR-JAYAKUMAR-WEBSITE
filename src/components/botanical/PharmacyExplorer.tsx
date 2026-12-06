"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, Leaf } from "lucide-react";
import {
  BOTANICAL_CATEGORIES,
  type BotanicalCategory,
  type BotanicalEntry,
} from "@/content/plants";
import { PlantCard } from "./PlantCard";

/**
 * Search + category filter over the PUBLIC plant list. The list is passed in
 * from the server (already filtered to Published entries), so unpublished
 * content is never bundled into client JavaScript in production.
 */
export function PharmacyExplorer({ plants }: { plants: BotanicalEntry[] }) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BotanicalCategory
  >("All");
  const [query, setQuery] = useState("");
  const prefersReduced = useReducedMotion();

  const filteredPlants = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plants.filter((plant) => {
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
  }, [plants, selectedCategory, query]);

  const categories: Array<"All" | BotanicalCategory> = [
    "All",
    ...BOTANICAL_CATEGORIES,
  ];

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs */}
        <div
          role="group"
          aria-label="Filter by plant part"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                  active
                    ? "text-warm-ivory"
                    : "border border-forest-green/20 bg-white/75 text-forest-green hover:border-forest-green/50"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "pharmacy-cat-pill"}
                    className="absolute inset-0 -z-0 bg-forest-green"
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
            className="w-full border border-forest-green/25 bg-white/90 py-2.5 pr-4 pl-11 text-sm text-ink-forest placeholder:text-ink-muted/70 focus:border-forest-green focus:outline-none"
          />
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {filteredPlants.length} botanical entries shown
      </p>

      {/* Results Grid */}
      {filteredPlants.length === 0 ? (
        <div className="border border-forest-green/15 bg-paper p-12 text-center" role="status">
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
            className="mt-5 bg-forest-green px-5 py-2 text-xs font-medium text-warm-ivory hover:bg-deep-botanical"
          >
            Reset Directory Filter
          </button>
        </div>
      ) : (
        <motion.div
          layout={!prefersReduced}
          className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlants.map((plant) => (
              <motion.div
                key={plant.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="[&>a]:w-full [&>a]:max-w-none"
              >
                <PlantCard plant={plant} theme="light" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
