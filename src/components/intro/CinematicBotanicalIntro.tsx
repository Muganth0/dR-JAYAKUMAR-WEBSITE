"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { SkipForward } from "lucide-react";
import gsap from "gsap";

const SEEN_KEY = "msn_cinematic_botanical_seen_v3";

type Props = { onComplete: () => void };

/**
 * A restrained, photographic brand film opening.
 * The botanical story is told through real clinic imagery, typography,
 * light and camera movement — never through illustrated plant shapes.
 */
export function CinematicBotanicalIntro({ onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const completed = useRef(false);

  useEffect(() => {
    const node = root.current;
    if (!node) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Continue with the intro if session storage is unavailable.
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reducedMotion) {
      onComplete();
      return;
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const finish = () => {
      if (completed.current) return;
      completed.current = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // The intro can still be dismissed without storage.
      }
      onComplete();
    };

    const q = gsap.utils.selector(node);
    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: finish,
    });

    gsap.set(q(".editorial-intro__image"), { scale: 1.13, autoAlpha: 0.52 });
    gsap.set(q(".editorial-intro__eyebrow"), { y: 14, autoAlpha: 0 });
    gsap.set(q(".editorial-intro__title-line"), { yPercent: 115 });
    gsap.set(q(".editorial-intro__rule"), { scaleX: 0, transformOrigin: "left center" });
    gsap.set(q(".editorial-intro__meta"), { y: 12, autoAlpha: 0 });
    gsap.set(q(".editorial-intro__skip"), { autoAlpha: 0 });

    timeline
      .to(q(".editorial-intro__image"), { scale: 1.035, autoAlpha: 1, duration: 4.8, ease: "power2.out" }, 0)
      .to(q(".editorial-intro__eyebrow"), { y: 0, autoAlpha: 1, duration: 0.8 }, 0.35)
      .to(q(".editorial-intro__title-line"), { yPercent: 0, duration: 1.05, stagger: 0.14, ease: "power4.out" }, 0.65)
      .to(q(".editorial-intro__rule"), { scaleX: 1, duration: 0.85 }, 1.55)
      .to(q(".editorial-intro__meta"), { y: 0, autoAlpha: 1, duration: 0.7 }, 1.8)
      .to(q(".editorial-intro__skip"), { autoAlpha: 1, duration: 0.4 }, 0.5)
      .to(node, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" }, 4.9);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previousOverflow;
      timeline.kill();
    };
    // This is a one-time opening sequence; the parent callback is stable for its lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = () => {
    if (completed.current) return;
    completed.current = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // The intro can still be dismissed without storage.
    }
    onComplete();
  };

  return (
    <div ref={root} className="cinematic-intro editorial-intro" role="dialog" aria-modal="true" aria-label="Maadurai Siddha introduction">
      <div className="editorial-intro__image" aria-hidden="true">
        <Image
          src="/images/clinic/hero-canopy.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
      </div>
      <div className="editorial-intro__shade" aria-hidden="true" />
      <div className="editorial-intro__frame" aria-hidden="true" />
      <button className="cinematic-skip editorial-intro__skip" type="button" onClick={handleSkip}>
        Skip <SkipForward size={14} aria-hidden="true" />
      </button>

      <div className="editorial-intro__content">
        <p className="editorial-intro__eyebrow">MAADURAI SIDDHA MARUTHUVA NILAYAM <span>·</span> AVADI</p>
        <h1 className="editorial-intro__title" aria-label="The wisdom of nature. The art of traditional healing.">
          <span className="editorial-intro__line"><span className="editorial-intro__title-line">The wisdom</span></span>
          <span className="editorial-intro__line"><span className="editorial-intro__title-line editorial-intro__title-line--accent">of nature.</span></span>
          <span className="editorial-intro__line editorial-intro__line--last"><span className="editorial-intro__title-line">The art of traditional healing.</span></span>
        </h1>
        <span className="editorial-intro__rule" />
        <p className="editorial-intro__meta">DR. D. JAYAKUMAR <span>—</span> SERVING AVADI SINCE 1995</p>
      </div>
      <span className="editorial-intro__index" aria-hidden="true">01 <i /> 03</span>
    </div>
  );
}
