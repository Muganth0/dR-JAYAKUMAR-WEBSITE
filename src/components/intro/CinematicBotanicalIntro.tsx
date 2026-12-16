"use client";

import { useEffect, useRef } from "react";
import { SkipForward } from "lucide-react";

const SEEN_KEY = "msn_cinematic_botanical_seen_v4";

type Props = { onComplete: () => void };

/**
 * Full-screen opening film. The video is intentionally the hero asset:
 * when playback ends, the intro closes and the actual homepage is revealed.
 */
export function CinematicBotanicalIntro({ onComplete }: Props) {
  const completed = useRef(false);

  const finish = () => {
    if (completed.current) return;
    completed.current = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Dismissal still works when storage is unavailable.
    }
    onComplete();
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // Continue with the opening film if storage is unavailable.
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reducedMotion) {
      onComplete();
      return;
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
    };
    // The opening is a one-time session experience.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="cinematic-intro video-intro" role="dialog" aria-modal="true" aria-label="Maadurai Siddha opening film">
      <video
        className="video-intro__media"
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/images/clinic/hero-canopy.jpg"
        onEnded={finish}
        onError={finish}
        aria-label="A seed grows into a flourishing tree"
      >
        <source src="/video/taaft-video-5d270c5d-78ef-42b6-b69f-da9acd9e37a2-part-1.mp4" type="video/mp4" />
      </video>
      <div className="video-intro__shade" aria-hidden="true" />
      <div className="video-intro__brand" aria-hidden="true">
        <p>MAADURAI SIDDHA MARUTHUVA NILAYAM <span>·</span> AVADI</p>
        <span className="video-intro__rule" />
        <h1>The wisdom of nature.</h1>
        <h2>The art of traditional healing.</h2>
        <small>DR. D. JAYAKUMAR · SERVING AVADI SINCE 1995</small>
      </div>
      <button className="cinematic-skip video-intro__skip" type="button" onClick={finish}>
        Skip film <SkipForward size={14} aria-hidden="true" />
      </button>
      <span className="video-intro__progress" aria-hidden="true" />
    </div>
  );
}
