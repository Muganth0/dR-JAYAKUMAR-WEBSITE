"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, SkipForward } from "lucide-react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";

const SEEN_KEY = "msn_cinematic_botanical_seen_v2";
const captions = [
  "A living tradition begins with a seed.",
  "Rooted deep. Reaching towards the light.",
  "Every leaf carries a story.",
  "Knowledge grows across generations.",
  "Maadurai Siddha Maruthuva Nilayam · Serving Avadi since 1995.",
];

type Props = { onComplete: () => void };

export function CinematicBotanicalIntro({ onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [caption, setCaption] = useState(captions[0]);
  const [active, setActive] = useState(true);
  const reducedMotion = useReducedMotion();

  const finish = () => {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* storage may be unavailable */ }
    setActive(false);
    onComplete();
  };

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (reducedMotion) {
      finish();
      return;
    }

    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* continue with intro */ }
    if (seen) {
      setActive(false);
      onComplete();
      return;
    }

    const node = root.current;
    if (!node) return;
    const q = gsap.utils.selector(node);
    const mm = gsap.matchMedia();
    const timeline = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: finish });

    mm.add({
      desktop: "(min-width: 768px)",
      mobile: "(max-width: 767px)",
    }, (context) => {
      const isMobile = context.conditions?.mobile ?? false;
      const duration = isMobile ? 0.82 : 1;
      gsap.set(q(".botanical-seed"), { autoAlpha: 0, y: 90, scale: 0.42, rotateX: 28 });
      gsap.set(q(".botanical-sprout"), { autoAlpha: 0, scaleY: 0, transformOrigin: "50% 100%" });
      gsap.set(q(".botanical-leaf"), { autoAlpha: 0, scale: 0, rotateY: 65 });
      gsap.set(q(".botanical-canopy"), { autoAlpha: 0, scale: 0.45, y: 70, rotateX: -18 });
      gsap.set(q(".botanical-trunk"), { scaleY: 0, transformOrigin: "50% 100%" });
      gsap.set(q(".botanical-roots"), { autoAlpha: 0, scale: 0.4 });
      gsap.set(q(".botanical-brand"), { autoAlpha: 0, y: 28 });
      gsap.set(q(".botanical-caption"), { autoAlpha: 0, y: 12 });

      timeline
        .to(q(".botanical-seed"), { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: 0.9 * duration })
        .to(q(".botanical-seed"), { y: 18, scale: 0.78, duration: 0.45 * duration, ease: "power2.in" }, "+=0.25")
        .to(q(".botanical-roots"), { autoAlpha: 1, scale: 1, duration: 0.65 * duration }, "<")
        .call(() => setCaption(captions[1]))
        .to(q(".botanical-seed"), { autoAlpha: 0, scale: 0.35, y: 52, duration: 0.45 * duration })
        .to(q(".botanical-sprout"), { autoAlpha: 1, scaleY: 1, duration: 0.8 * duration }, "-=0.15")
        .to(q(".botanical-leaf"), { autoAlpha: 1, scale: 1, rotateY: 0, stagger: 0.12, duration: 0.48 * duration }, "-=0.15")
        .call(() => setCaption(captions[2]))
        .to(q(".botanical-sprout"), { scale: 1.12, duration: 0.45 * duration }, "+=0.2")
        .to(q(".botanical-trunk"), { scaleY: 1, duration: 0.8 * duration })
        .to(q(".botanical-canopy"), { autoAlpha: 1, scale: 1, y: 0, rotateX: 0, duration: 1.05 * duration }, "-=0.35")
        .call(() => setCaption(captions[3]))
        .to(q(".botanical-scene"), { scale: 1.12, y: -18, duration: 0.75 * duration }, "+=0.25")
        .to(q(".botanical-caption"), { autoAlpha: 0, y: -8, duration: 0.25 })
        .call(() => setCaption(captions[4]))
        .to(q(".botanical-brand"), { autoAlpha: 1, y: 0, duration: 0.75 * duration })
        .to(q(".botanical-caption"), { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.45")
        .to(node, { autoAlpha: 0, duration: 0.75, delay: 0.9, ease: "power2.inOut" });

      return () => timeline.kill();
    });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previousOverflow;
      mm.revert();
      timeline.kill();
    };
  // Intentionally runs once: the intro is a one-time session experience.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!active) return null;

  return (
    <div ref={root} className="cinematic-intro" role="dialog" aria-modal="true" aria-label="Maadurai Siddha botanical opening">
      <div className="cinematic-atmosphere" aria-hidden="true" />
      <div className="cinematic-grain" aria-hidden="true" />
      <div className="cinematic-particles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <i key={index} style={{ "--particle-index": index } as CSSProperties & { "--particle-index": number }} />)}
      </div>

      <button className="cinematic-skip" type="button" onClick={finish}>
        Skip introduction <SkipForward size={15} aria-hidden="true" />
      </button>

      <div className="cinematic-content">
        <div className="botanical-scene" aria-hidden="true">
          <div className="botanical-ground" />
          <div className="botanical-roots">
            <span /><span /><span /><span /><span />
          </div>
          <div className="botanical-seed">
            <span className="seed-highlight" />
            <span className="seed-seam" />
          </div>
          <div className="botanical-sprout">
            <span className="sprout-stem" />
            <span className="botanical-leaf leaf-left" />
            <span className="botanical-leaf leaf-right" />
            <span className="botanical-leaf leaf-top" />
          </div>
          <div className="botanical-tree">
            <div className="botanical-trunk" />
            <div className="botanical-canopy">
              {Array.from({ length: 13 }, (_, index) => <span key={index} className={`tree-leaf tree-leaf-${index + 1}`} />)}
            </div>
          </div>
          <div className="botanical-orbit orbit-one" />
          <div className="botanical-orbit orbit-two" />
        </div>

        <div className="cinematic-copy">
          <p className="cinematic-kicker">A heritage rooted in nature</p>
          <p className="botanical-caption" aria-live="polite">{caption}</p>
          <div className="botanical-brand">
            <span className="brand-rule" />
            <p>MAADURAI SIDDHA</p>
            <h1>Rooted in nature.<br /><em>Guided by knowledge.</em></h1>
            <span className="brand-subtitle">DR. D. JAYAKUMAR · AVADI · EST. 1995</span>
            <span className="brand-rule" />
          </div>
        </div>
      </div>
      <span className="cinematic-progress" aria-hidden="true"><i /></span>
      <span className="sr-only">An animated botanical introduction. Use Escape or Skip introduction to continue.</span>
    </div>
  );
}
