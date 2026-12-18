"use client";

import { useState } from "react";
import { Pause, Play, Quote } from "lucide-react";
import type { PatientExperience } from "@/content/testimonials";

/**
 * A slowly scrolling strip of patient experiences. Shows only what it is given,
 * which is only published, patient-approved quotes (see getPublishedExperiences).
 * Pauses on hover, on keyboard focus and with the Pause button; people who ask
 * for less motion get a still row they can scroll by hand.
 */
export function ExperienceStrip({
  experiences,
  tone = "light",
}: {
  experiences: PatientExperience[];
  tone?: "light" | "dark";
}) {
  const [paused, setPaused] = useState(false);
  if (experiences.length === 0) return null;

  // Repeat short lists so the strip is always wider than the screen.
  const set: PatientExperience[] = [];
  while (set.length < 6) set.push(...experiences);
  const seconds = Math.max(30, set.length * 9);
  const dark = tone === "dark";

  const card = (exp: PatientExperience, key: string, hidden: boolean) => (
    <li
      key={key}
      aria-hidden={hidden || undefined}
      className={`experience-card flex w-[15.5rem] shrink-0 flex-col justify-between border p-6 sm:w-[24rem] ${
        dark ? "border-herbal-gold/25 bg-forest-green/60" : "border-forest-green/15 bg-white/90 shadow-sm"
      }`}
    >
      <figure>
        <Quote className="h-6 w-6 text-herbal-gold" aria-hidden="true" />
        <blockquote
          className={`mt-3 font-serif text-xl italic leading-snug ${dark ? "text-warm-ivory" : "text-forest-green"}`}
        >
          “{exp.approvedQuote}”
        </blockquote>
        <figcaption className={`mt-4 text-sm ${dark ? "text-soft-sage/85" : "text-ink-muted"}`}>
          <span className={`font-semibold ${dark ? "text-herbal-gold" : "text-herbal-green"}`}>{exp.publicAttribution}</span>
          {" · "}
          {exp.concernArea}
        </figcaption>
      </figure>
    </li>
  );

  return (
    <div className="experience-strip relative" data-paused={paused || undefined}>
      <div className="experience-viewport overflow-hidden">
        <ul
          className="experience-track flex w-max gap-5 py-2"
          style={{ animationDuration: `${seconds}s` }}
          aria-label="Patient experiences"
        >
          {set.map((exp, i) => card(exp, `a-${exp.id}-${i}`, i >= experiences.length))}
          {set.map((exp, i) => card(exp, `b-${exp.id}-${i}`, true))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className={`experience-toggle mt-5 inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
          dark
            ? "border-herbal-gold/40 text-herbal-gold hover:bg-herbal-gold/10"
            : "border-forest-green/25 text-forest-green hover:bg-soft-sage/40"
        }`}
      >
        {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
