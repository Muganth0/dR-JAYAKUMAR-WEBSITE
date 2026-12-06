"use client";

import React, { useEffect, useRef } from "react";
import { getGsap, MOTION_QUERIES } from "@/lib/gsap";

type Tag = "p" | "h2" | "h3" | "blockquote";

interface ScrollColorTextProps {
  text: string;
  as?: Tag;
  className?: string;
  /** Colour words fade FROM (CSS colour). Must keep readable contrast. */
  fromColor: string;
  /** Colour words fade TO. */
  toColor: string;
}

/**
 * Progressive, scroll-scrubbed word colour reveal (editorial statement style).
 * The full sentence is always present in the DOM as normal text, so screen
 * readers and reduced-motion users get the finished state immediately.
 */
export function ScrollColorText({
  text,
  as = "p",
  className = "",
  fromColor,
  toColor,
}: ScrollColorTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(/\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERIES.motion, () => {
      const targets = el.querySelectorAll<HTMLSpanElement>("[data-word]");
      gsap.fromTo(
        targets,
        { color: fromColor },
        {
          color: toColor,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        }
      );
    });

    return () => mm.revert();
  }, [fromColor, toColor, text]);

  const Component = as as React.ElementType;

  return (
    <Component ref={ref} className={className} style={{ color: toColor }}>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span data-word="">{word}</span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Component>
  );
}
