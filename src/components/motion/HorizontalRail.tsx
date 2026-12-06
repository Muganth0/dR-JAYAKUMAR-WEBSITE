"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getGsap, MOTION_QUERIES } from "@/lib/gsap";

interface HorizontalRailProps {
  /** Accessible name for the scrollable region. */
  label: string;
  /** Pin the section and drive the rail with vertical scroll on desktop. */
  pinOnDesktop?: boolean;
  theme?: "light" | "dark";
  /** Optional heading content rendered above the rail (inside the pin). */
  header?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Editorial horizontal gallery.
 * - Desktop + motion allowed + pinOnDesktop: the section pins and vertical
 *   scroll moves the rail sideways (GSAP ScrollTrigger).
 * - Everywhere else (touch, tablet, reduced motion): a native horizontal
 *   scroller with scroll-snap, touch swipe and Previous/Next buttons.
 * Keyboard focus moving onto an off-screen card scrolls it into view in both modes.
 */
export function HorizontalRail({
  label,
  pinOnDesktop = false,
  theme = "light",
  header,
  children,
  className = "",
}: HorizontalRailProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const isDark = theme === "dark";

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  // Native-scroll mode: track edges for button state.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || pinned) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [pinned, updateEdges]);

  // Pinned desktop mode.
  useEffect(() => {
    if (!pinOnDesktop) return;
    const section = sectionRef.current;
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!section || !scroller || !track) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(`${MOTION_QUERIES.motion} and ${MOTION_QUERIES.desktop}`, () => {
      setPinned(true);
      scroller.scrollLeft = 0;
      gsap.set(scroller, { overflowX: "hidden" });

      const distance = () => Math.max(0, track.scrollWidth - scroller.clientWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Keep keyboard users oriented: focusing a card scrolls the page to the
      // point where that card is in view.
      const onFocusIn = (event: FocusEvent) => {
        const st = tween.scrollTrigger;
        const item = (event.target as HTMLElement).closest("li");
        if (!st || !item || !track.contains(item)) return;
        const total = distance();
        if (total <= 0) return;
        const target = Math.min(total, Math.max(0, item.offsetLeft - 24));
        const y = st.start + (target / total) * (st.end - st.start);
        window.scrollTo({ top: y, behavior: "auto" });
      };
      track.addEventListener("focusin", onFocusIn);

      // Browsers natively scroll even overflow-hidden containers to reveal a
      // focused element; that would double up with the GSAP translate.
      const lockNativeScroll = () => {
        if (scroller.scrollLeft !== 0) scroller.scrollLeft = 0;
      };
      scroller.addEventListener("scroll", lockNativeScroll, { passive: true });

      return () => {
        track.removeEventListener("focusin", onFocusIn);
        scroller.removeEventListener("scroll", lockNativeScroll);
        setPinned(false);
      };
    });

    return () => mm.revert();
  }, [pinOnDesktop]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    const first = trackRef.current?.querySelector("li");
    if (!el) return;
    const step = first ? first.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    const reduced = window.matchMedia(MOTION_QUERIES.reduce).matches;
    el.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  const btn = `inline-flex h-11 w-11 items-center justify-center border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
    isDark
      ? "border-herbal-gold/40 text-herbal-gold hover:bg-herbal-gold hover:text-deep-botanical"
      : "border-forest-green/30 text-forest-green hover:bg-forest-green hover:text-warm-ivory"
  }`;

  return (
    <div
      ref={sectionRef}
      className={`relative flex flex-col justify-center overflow-hidden ${pinned ? "min-h-screen pt-28 pb-10" : ""} ${className}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="min-w-0 flex-1">{header}</div>
        {!pinned && (
          <div className="flex shrink-0 gap-2" role="group" aria-label={`${label} controls`}>
            <button type="button" className={btn} onClick={() => scrollByCard(-1)} disabled={!canPrev} aria-label="Show previous items">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" className={btn} onClick={() => scrollByCard(1)} disabled={!canNext} aria-label="Show next items">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollerRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="rail-scroll mt-10 snap-x snap-mandatory overflow-x-auto scroll-px-4 sm:scroll-px-6 lg:scroll-px-8 focus-visible:outline-offset-[-4px]"
      >
        <ul
          ref={trackRef}
          className="flex w-max gap-6 px-4 pb-2 will-change-transform sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {React.Children.map(children, (child) =>
            child ? <li className="snap-start">{child}</li> : null
          )}
        </ul>
      </div>
      {pinned && (
        <p className={`mx-auto mt-6 w-full max-w-7xl px-4 text-xs tracking-wide sm:px-6 lg:px-8 ${isDark ? "text-soft-sage/60" : "text-ink-muted/80"}`}>
          Keep scrolling to move through the gallery
        </p>
      )}
    </div>
  );
}
