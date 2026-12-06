"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faqs";

export function FaqAccordion({
  items,
  headingLevel = 3,
}: {
  items: FaqItem[];
  headingLevel?: 2 | 3;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`overflow-hidden border transition-colors duration-300 ${
              isOpen
                ? "border-herbal-gold/70 bg-white shadow-[0_12px_30px_-20px_rgba(18,61,42,0.4)]"
                : "border-forest-green/15 bg-white/75 hover:border-forest-green/35"
            }`}
          >
            <Heading>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="block space-y-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-herbal-green">
                    {item.category}
                  </span>
                  <span className="block font-serif text-xl font-semibold text-forest-green sm:text-2xl">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 border-forest-green bg-forest-green text-herbal-gold"
                      : "border-forest-green/20 text-forest-green"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </Heading>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-forest-green/10 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                    <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
