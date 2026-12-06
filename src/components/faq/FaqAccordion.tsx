"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ShieldAlert } from "lucide-react";
import type { FaqItem } from "@/content/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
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
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
              isOpen
                ? "border-herbal-gold/70 bg-white shadow-[0_12px_30px_-20px_rgba(18,61,42,0.4)]"
                : "border-forest-green/15 bg-white/75 hover:border-forest-green/35"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <div className="space-y-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-herbal-green">
                    {item.category}
                  </span>
                  <span className="block font-serif text-xl font-semibold text-forest-green sm:text-2xl">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 border-forest-green bg-forest-green text-herbal-gold"
                      : "border-forest-green/20 text-forest-green"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>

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
                    {item.verificationNote && (
                      <div className="mt-3 inline-flex items-start gap-2 rounded-xl border border-earth-brown/20 bg-[#FBF8F1] px-3 py-2 text-xs text-earth-brown">
                        <ShieldAlert
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-herbal-gold"
                          aria-hidden="true"
                        />
                        <span>{item.verificationNote}</span>
                      </div>
                    )}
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
