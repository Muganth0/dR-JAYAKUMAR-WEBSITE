"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export interface ImpactFigure {
  value: number;
  suffix?: string;
  label: string;
  /** Where the figure comes from — every figure must be traceable. */
  basis: string;
  /** Count up from this value (e.g. a year counts from a nearby year). */
  from?: number;
}

function CountUp({ value, from = 0, suffix = "", start }: { value: number; from?: number; suffix?: string; start: boolean }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (!start || reduced) return;
    let raf = 0;
    const duration = 1600;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduced, value, from]);

  const shown = reduced ? value : display;
  return (
    <>
      {/* Animated digits are hidden from AT; the final value is announced once. */}
      <span aria-hidden="true">
        {shown}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  );
}

/**
 * Impact band with count-up figures and growing bars. Only figures derived
 * from verified clinic identity or the site's own published structure may be
 * passed in — never ratings, patient counts or outcome statistics.
 */
export function ImpactBand({ figures }: { figures: ImpactFigure[] }) {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();
  const active = inView || Boolean(reduced);

  return (
    <dl ref={ref} className="grid gap-px overflow-hidden border border-herbal-gold/20 bg-herbal-gold/20 sm:grid-cols-2 lg:grid-cols-4">
      {figures.map((fig) => (
        <div key={fig.label} className="flex flex-col justify-between bg-deep-botanical p-7 sm:p-8">
          <dt className="eyebrow text-herbal-gold/85">{fig.label}</dt>
          <dd className="mt-6">
            <span className="block font-serif text-6xl font-medium leading-none tracking-tight text-warm-ivory sm:text-7xl">
              <CountUp value={fig.value} from={fig.from} suffix={fig.suffix} start={active} />
            </span>
            <span className="mt-6 block h-px w-full bg-soft-sage/15" aria-hidden="true">
              <span
                className="block h-px bg-herbal-gold transition-[width] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: active ? "100%" : "0%" }}
              />
            </span>
            <span className="mt-3 block text-xs leading-relaxed text-soft-sage/70">{fig.basis}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
