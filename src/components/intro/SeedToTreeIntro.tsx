"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { Phone, ArrowRight, RotateCcw } from "lucide-react";
import { CLINIC_INFO } from "@/content/clinic";

export const INTRO_STORAGE_KEY = "msn_seed_to_tree_seen_v1";

/**
 * Inline, pre-hydration script for the home page. It marks <html> with
 * data-intro="pending" for first-time visitors in this session so a static
 * veil covers the hero until the intro mounts (no flash of content). The veil
 * removes itself via CSS after a few seconds if JavaScript never hydrates.
 */
export const INTRO_PREPAINT_SCRIPT = `try{if(!sessionStorage.getItem("${"msn_seed_to_tree_seen_v1"}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-intro","pending")}}catch(e){}`;

interface SceneMeta {
  id: number;
  label: string;
  caption: string;
}

const SCENES: SceneMeta[] = [
  {
    id: 1,
    label: "The Seed in the Wind",
    caption: "EVERYTHING BEGINS WITH A SEED.",
  },
  {
    id: 2,
    label: "Landing on Fertile Soil",
    caption: "EVERY SEED CARRIES THE POSSIBILITY OF LIFE.",
  },
  {
    id: 3,
    label: "Germination",
    caption: "WITHIN THE SMALLEST BEGINNING LIES THE POTENTIAL TO GROW.",
  },
  {
    id: 4,
    label: "The Medicinal Plant",
    caption: "EVERY PLANT HAS ITS OWN STORY. EVERY HERB HAS ITS OWN PROPERTIES.",
  },
  {
    id: 5,
    label: "Mature Tree",
    caption: "NATURE NEVER CREATES WITHOUT A PURPOSE.",
  },
  {
    id: 6,
    label: "Nature's Knowledge",
    caption:
      "THE WISDOM OF NATURE. THE KNOWLEDGE OF GENERATIONS. THE IMPORTANCE OF THE RIGHT CARE.",
  },
  {
    id: 7,
    label: "Clinic Reveal",
    caption: "Serving Avadi Since 1995.",
  },
];

interface SeedToTreeIntroProps {
  forceOpen?: boolean;
  onComplete: () => void;
}

export function SeedToTreeIntro({
  forceOpen = false,
  onComplete,
}: SeedToTreeIntroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const prefersReduced = useReducedMotion();
  const reducedMotion = Boolean(prefersReduced);
  const [activeScene, setActiveScene] = useState<number>(1);
  const exitingRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishIntro = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    const done = () => onCompleteRef.current();
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage unavailability
    }
    if (tlRef.current) {
      tlRef.current.kill();
    }
    if (stageRef.current && !reducedMotion) {
      gsap.to(stageRef.current, {
        opacity: 0,
        duration: 0.55,
        ease: "power2.inOut",
        onComplete: done,
      });
    } else {
      done();
    }
  }, [reducedMotion]);

  // Lock background scrolling while the intro covers the page; on replay,
  // move keyboard focus into the intro and restore it afterwards.
  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    root.removeAttribute("data-intro");

    const previouslyFocused = document.activeElement as HTMLElement | null;
    if (forceOpen) skipButtonRef.current?.focus({ preventScroll: true });

    return () => {
      root.style.overflow = previousOverflow;
      if (forceOpen && previouslyFocused?.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [forceOpen]);

  // Escape key skips immediately
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [finishIntro]);

  // Lightweight atmospheric Canvas particles (warm golden pollen & soil motes)
  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 22 : 48;
    let animationId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.8 + Math.random() * 2.2,
      vx: 0.25 + Math.random() * 0.45,
      vy: -0.18 + Math.random() * 0.36,
      alpha: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.x += p.vx + Math.sin(time * 0.0008 + p.phase) * 0.25;
        p.y += p.vy + Math.cos(time * 0.0006 + p.phase) * 0.15;
        if (p.x > window.innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = window.innerHeight + 10;
        if (p.y > window.innerHeight + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(215, 185, 120, ${p.alpha})`;
        ctx.fill();
      }
      animationId = requestAnimationFrame(render);
    };
    animationId = requestAnimationFrame(render);

    // A cap on the total runtime keeps the particle loop from running forever
    // if the visitor leaves the intro open in a background tab.
    const stopTimer = window.setTimeout(() => cancelAnimationFrame(animationId), 60000);

    return () => {
      window.clearTimeout(stopTimer);
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  // Master 7-Scene GSAP Timeline (~15s desktop, ~10.5s mobile)
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const speed = isMobile ? 0.72 : 1;

      // Prepare SVG stroke lengths for organic drawing
      const rootPaths = gsap.utils.toArray<SVGPathElement>(".botanical-root-path");
      rootPaths.forEach((p) => {
        const len = p.getTotalLength?.() || 120;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const stemPaths = gsap.utils.toArray<SVGPathElement>(".botanical-stem-path");
      stemPaths.forEach((p) => {
        const len = p.getTotalLength?.() || 240;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const veinPaths = gsap.utils.toArray<SVGPathElement>(".botanical-vein-path");
      veinPaths.forEach((p) => {
        const len = p.getTotalLength?.() || 180;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
      });
      tlRef.current = tl;

      // Initial state
      gsap.set(".scene-soil", { opacity: 0, y: 26 });
      gsap.set(".scene-seed", { opacity: 0, x: -160, y: -110, rotation: -28, scale: 0.9 });
      gsap.set(".scene-impact-ring", { opacity: 0, scale: 0.3 });
      gsap.set(".scene-plant-leaf", { opacity: 0, scale: 0, transformOrigin: "50% 90%" });
      gsap.set(".scene-tree-group", { opacity: 0, scale: 0.72, transformOrigin: "50% 85%" });
      gsap.set(".scene-sunbeams", { opacity: 0 });
      gsap.set(".scene-leaf-zoom", { opacity: 0, scale: 0.65, transformOrigin: "50% 50%" });
      gsap.set(".scene-clinic-reveal", { opacity: 0, y: 20 });

      // SCENE 1 — The seed in the wind (0s -> 2.3s)
      tl.call(() => setActiveScene(1))
        .to(".scene-seed", {
          opacity: 1,
          x: -20,
          y: -45,
          rotation: 8,
          duration: 1.9 * speed,
          ease: "sine.inOut",
        })
        .to(
          ".scene-wind-streak",
          {
            opacity: 0.55,
            x: 35,
            duration: 1.6 * speed,
            stagger: 0.12,
          },
          "<"
        );

      // SCENE 2 — Landing on fertile soil (2.3s -> 4.4s)
      tl.call(() => setActiveScene(2))
        .to(".scene-soil", { opacity: 1, y: 0, duration: 0.9 * speed }, "<")
        .to(".scene-seed", {
          x: 0,
          y: 66,
          rotation: 0,
          scale: 1,
          duration: 1.2 * speed,
          ease: "power3.inOut",
        })
        .to(
          ".scene-impact-ring",
          {
            opacity: 0.85,
            scale: 1.8,
            duration: 0.8 * speed,
            ease: "power2.out",
          },
          "-=0.25"
        )
        .to(".scene-impact-ring", { opacity: 0, duration: 0.45 * speed });

      // SCENE 3 — Germination (4.4s -> 6.8s)
      tl.call(() => setActiveScene(3))
        .to(".scene-seed", { scale: 1.12, opacity: 0.85, duration: 0.5 * speed })
        .to(
          ".botanical-root-path",
          {
            strokeDashoffset: 0,
            duration: 1.5 * speed,
            stagger: 0.14,
            ease: "power2.out",
          },
          "<"
        )
        .to(
          ".botanical-stem-shoot",
          {
            strokeDashoffset: 0,
            duration: 1.4 * speed,
            ease: "power2.out",
          },
          "-=1.1"
        );

      // SCENE 4 — The medicinal plant (6.8s -> 9.2s)
      tl.call(() => setActiveScene(4))
        .to(".scene-plant-leaf", {
          opacity: 1,
          scale: 1,
          duration: 1.1 * speed,
          stagger: 0.16,
          ease: "back.out(1.4)",
        })
        .to(
          ".scene-herb-canopy",
          {
            rotation: 1.8,
            transformOrigin: "50% 80%",
            duration: 1.1 * speed,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          "-=0.3"
        );

      // SCENE 5 — Mature tree (9.2s -> 11.7s)
      tl.call(() => setActiveScene(5))
        .to(".scene-herb-stage", {
          opacity: 0.15,
          scale: 0.88,
          duration: 0.7 * speed,
        })
        .to(
          ".scene-tree-group",
          {
            opacity: 1,
            scale: 1,
            duration: 1.6 * speed,
            ease: "power3.out",
          },
          "<"
        )
        .to(
          ".scene-sunbeams",
          {
            opacity: 0.7,
            duration: 1.3 * speed,
          },
          "-=1.1"
        );

      // SCENE 6 — Nature's knowledge (11.7s -> 14.1s)
      tl.call(() => setActiveScene(6))
        .to(".scene-tree-group, .scene-soil, .scene-sunbeams, .scene-herb-stage", {
          opacity: 0,
          scale: 1.18,
          duration: 0.85 * speed,
          ease: "power2.inOut",
        })
        .to(
          ".scene-leaf-zoom",
          {
            opacity: 1,
            scale: 1,
            duration: 1.0 * speed,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .to(
          ".botanical-vein-path",
          {
            strokeDashoffset: 0,
            duration: 1.4 * speed,
            stagger: 0.08,
            ease: "power2.inOut",
          },
          "-=0.4"
        );

      // SCENE 7 — Clinic reveal (14.1s+)
      tl.call(() => setActiveScene(7))
        .to(".scene-leaf-zoom", {
          y: -90,
          scale: 0.56,
          opacity: 0.85,
          duration: 0.9 * speed,
          ease: "power3.inOut",
        })
        .to(
          ".scene-clinic-reveal",
          {
            opacity: 1,
            y: 0,
            duration: 0.9 * speed,
            ease: "power3.out",
          },
          "-=0.45"
        );
    }, stageRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [reducedMotion]);

  const jumpToScene7 = () => {
    if (tlRef.current) {
      tlRef.current.progress(1);
    }
    setActiveScene(7);
  };

  const displayedScene = reducedMotion ? 7 : activeScene;
  const currentSceneMeta = SCENES[displayedScene - 1] || SCENES[6];

  return (
    <div
      ref={stageRef}
      role="region"
      aria-label="Seed to Tree Botanical Opening Experience"
      className="fixed inset-0 z-40 flex flex-col justify-between overflow-hidden bg-deep-botanical pt-20 pb-8 text-warm-ivory"
    >
      {/* Layered Deep Botanical Gradient Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(49,91,61,0.45)_0%,rgba(18,61,42,0.55)_38%,rgba(12,40,28,0.98)_82%)]"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Top Controls Bar (Always-visible Skip Intro) */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-herbal-gold/90">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-herbal-gold" aria-hidden="true" />
          <span>
            Scene {displayedScene} of 7 · {currentSceneMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {activeScene < 7 && !reducedMotion && (
            <button
              type="button"
              onClick={jumpToScene7}
              className="hidden border border-soft-sage/25 px-3.5 py-1.5 text-xs font-medium text-soft-sage/90 transition-colors hover:border-herbal-gold hover:text-herbal-gold sm:inline-flex"
            >
              Jump to Reveal
            </button>
          )}
          <button
            ref={skipButtonRef}
            type="button"
            onClick={finishIntro}
            className="inline-flex items-center gap-1.5 border border-herbal-gold/55 bg-forest-green/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-herbal-gold backdrop-blur-md transition-all hover:bg-herbal-gold hover:text-deep-botanical"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Central Botanical Cinema Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 text-center">
        {reducedMotion ? (
          /* Static Accessible Reduced-Motion Reveal */
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-herbal-gold/75 bg-black shadow-[0_14px_40px_-12px_rgba(215,185,120,0.45)]">
              <Image
                src={CLINIC_INFO.practitioner.logoSrc}
                alt="Dr. D. Jayakumar Official Emblem Logo"
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-herbal-gold">
              {CLINIC_INFO.servingPhrase}
            </p>
            <h2 className="font-serif text-4xl font-semibold text-warm-ivory sm:text-5xl">
              {CLINIC_INFO.name}
            </h2>
            <p className="text-base text-soft-sage/90">
              Led by {CLINIC_INFO.practitioner.name} ·{" "}
              {CLINIC_INFO.specializations.slice(0, 3).join(" · ")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={finishIntro}
                className="inline-flex items-center gap-2 bg-herbal-gold px-7 py-3 text-sm font-semibold text-deep-botanical hover:bg-champagne"
              >
                <span>Explore the Clinic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={CLINIC_INFO.contact.primaryPhoneHref}
                className="inline-flex items-center gap-2 border border-herbal-gold/45 px-6 py-3 text-sm font-medium text-warm-ivory hover:border-herbal-gold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="relative flex w-full flex-col items-center">
            {/* Botanical SVG Canvas */}
            <div className="relative h-[260px] w-full max-w-[540px] sm:h-[330px]">
              <svg
                viewBox="0 0 480 340"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="sunGlow" cx="50%" cy="35%" r="55%">
                    <stop offset="0%" stopColor="#D7B978" stopOpacity="0.34" />
                    <stop offset="55%" stopColor="#315B3D" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#0C281C" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#563928" />
                    <stop offset="50%" stopColor="#76513C" />
                    <stop offset="100%" stopColor="#432B1E" />
                  </linearGradient>
                  <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4A7E56" />
                    <stop offset="65%" stopColor="#315B3D" />
                    <stop offset="100%" stopColor="#123D2A" />
                  </linearGradient>
                </defs>

                {/* Ambient Warm Sun Halo */}
                <circle cx="240" cy="130" r="155" fill="url(#sunGlow)" />

                {/* Scene 1 Wind Streaks */}
                <g className="opacity-30">
                  <path
                    className="scene-wind-streak"
                    d="M40 90 Q140 70 230 95"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />
                  <path
                    className="scene-wind-streak"
                    d="M70 125 Q180 112 290 132"
                    fill="none"
                    stroke="#DCE7D7"
                    strokeWidth="0.9"
                    strokeDasharray="4 8"
                  />
                </g>

                {/* Scene 2 Fertile Soil Horizon */}
                <g className="scene-soil">
                  <path
                    d="M40 250 Q150 234 240 242 Q340 250 440 240 L440 310 L40 310 Z"
                    fill="#76513C"
                    fillOpacity="0.45"
                  />
                  <path
                    d="M40 250 Q150 234 240 242 Q340 250 440 240"
                    fill="none"
                    stroke="#D7B978"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    className="scene-impact-ring"
                    cx="240"
                    cy="242"
                    rx="32"
                    ry="8"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Scenes 3 & 4: Seed, Roots, Shoot & Medicinal Herb */}
                <g className="scene-herb-stage">
                  {/* Germination Roots */}
                  <path
                    className="botanical-root-path"
                    d="M240 244 C236 262, 224 276, 206 292"
                    fill="none"
                    stroke="#D7B978"
                    strokeOpacity="0.7"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-root-path"
                    d="M240 244 C244 265, 258 280, 274 295"
                    fill="none"
                    stroke="#D7B978"
                    strokeOpacity="0.7"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-root-path"
                    d="M240 246 C239 270, 241 286, 238 304"
                    fill="none"
                    stroke="#76513C"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Seed */}
                  <g className="scene-seed" transform="translate(240, 174)">
                    <path
                      d="M0 -12 C7 -5, 8 6, 0 11 C-8 6, -7 -5, 0 -12 Z"
                      fill="#D7B978"
                      stroke="#76513C"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M0 -9 L0 9"
                      stroke="#76513C"
                      strokeWidth="1"
                      strokeOpacity="0.7"
                    />
                  </g>

                  {/* Emerging Shoot & Medicinal Leaves */}
                  <g className="scene-herb-canopy">
                    <path
                      className="botanical-stem-path botanical-stem-shoot"
                      d="M240 240 C240 212, 236 184, 240 144"
                      fill="none"
                      stroke="#78A883"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      className="scene-plant-leaf"
                      d="M240 206 C214 196, 198 176, 204 162 C220 166, 234 184, 240 206 Z"
                      fill="url(#leafGrad)"
                      stroke="#D7B978"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <path
                      className="scene-plant-leaf"
                      d="M240 198 C266 188, 282 168, 276 154 C260 158, 246 176, 240 198 Z"
                      fill="url(#leafGrad)"
                      stroke="#D7B978"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <path
                      className="scene-plant-leaf"
                      d="M240 166 C214 150, 204 128, 214 114 C230 124, 238 144, 240 166 Z"
                      fill="url(#leafGrad)"
                      stroke="#D7B978"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                    />
                    <path
                      className="scene-plant-leaf"
                      d="M240 160 C266 144, 276 122, 266 108 C250 118, 242 138, 240 160 Z"
                      fill="url(#leafGrad)"
                      stroke="#D7B978"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                    />
                    <path
                      className="scene-plant-leaf"
                      d="M240 144 C232 124, 235 104, 240 94 C245 104, 248 124, 240 144 Z"
                      fill="#5A9468"
                      stroke="#D7B978"
                      strokeOpacity="0.65"
                      strokeWidth="1"
                    />
                  </g>
                </g>

                {/* Scene 5: Magnificent Mature Canopy Tree */}
                <g className="scene-tree-group">
                  {/* Sunbeams through canopy */}
                  <g className="scene-sunbeams">
                    <polygon
                      points="240,20 130,245 190,245"
                      fill="#D7B978"
                      fillOpacity="0.08"
                    />
                    <polygon
                      points="240,20 275,245 345,245"
                      fill="#D7B978"
                      fillOpacity="0.07"
                    />
                  </g>

                  {/* Trunk & Main Boughs */}
                  <path
                    d="M226 245 C231 200, 233 170, 224 136 L184 102 L192 94 L232 126 C236 108, 238 90, 240 78 C242 92, 246 110, 250 124 L292 92 L299 100 L256 136 C249 170, 250 205, 258 245 Z"
                    fill="url(#trunkGrad)"
                  />

                  {/* Layered Lush Botanical Canopy */}
                  <ellipse cx="240" cy="96" rx="108" ry="52" fill="#123D2A" />
                  <ellipse cx="176" cy="112" rx="68" ry="38" fill="#1B4D35" />
                  <ellipse cx="304" cy="112" rx="68" ry="38" fill="#1B4D35" />
                  <ellipse cx="240" cy="84" rx="84" ry="42" fill="#315B3D" fillOpacity="0.88" />
                  <ellipse cx="212" cy="76" rx="44" ry="24" fill="#487A54" fillOpacity="0.55" />
                  <ellipse cx="272" cy="80" rx="40" ry="22" fill="#D7B978" fillOpacity="0.16" />
                </g>

                {/* Scene 6 & 7: Translucent Leaf Veins Crest */}
                <g className="scene-leaf-zoom">
                  <path
                    d="M240 52 C178 96, 166 196, 240 278 C314 196, 302 96, 240 52 Z"
                    fill="#123D2A"
                    fillOpacity="0.85"
                    stroke="#D7B978"
                    strokeWidth="2"
                  />
                  {/* Central & lateral veins */}
                  <path
                    className="botanical-vein-path"
                    d="M240 64 L240 268"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 112 C222 104, 206 96, 196 86"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 112 C258 104, 274 96, 284 86"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 152 C216 142, 196 132, 184 120"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 152 C264 142, 284 132, 296 120"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 194 C218 184, 200 174, 190 162"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 194 C262 184, 280 174, 290 162"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 232 C224 224, 212 216, 206 206"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    className="botanical-vein-path"
                    d="M240 232 C256 224, 268 216, 274 206"
                    fill="none"
                    stroke="#D7B978"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>

            {/* Scene Narrative Caption (Scenes 1-6) */}
            {activeScene < 7 && (
              <div className="mt-2 max-w-2xl px-2">
                <p
                  key={activeScene}
                  aria-live="polite"
                  className="font-serif text-xl font-medium tracking-[0.06em] text-warm-ivory sm:text-2xl lg:text-3xl"
                >
                  “{currentSceneMeta.caption}”
                </p>
              </div>
            )}

            {/* Scene 7 Clinic Identity Reveal */}
            <div className="scene-clinic-reveal -mt-6 max-w-2xl space-y-4 px-2">
              <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border border-herbal-gold/70 bg-black shadow-[0_10px_30px_-8px_rgba(215,185,120,0.5)] sm:h-24 sm:w-24">
                <Image
                  src={CLINIC_INFO.practitioner.logoSrc}
                  alt="Dr. D. Jayakumar Official Emblem Logo"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-herbal-gold">
                {CLINIC_INFO.servingPhrase}
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-warm-ivory sm:text-5xl">
                {CLINIC_INFO.name}
              </h2>
              <p className="text-sm text-soft-sage/90 sm:text-base">
                {CLINIC_INFO.practitioner.name} ·{" "}
                {CLINIC_INFO.specializations.join(" · ")}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={finishIntro}
                  className="inline-flex items-center gap-2 bg-herbal-gold px-7 py-3 text-sm font-semibold text-deep-botanical shadow-lg transition-all hover:bg-champagne"
                >
                  <span>Explore the Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={CLINIC_INFO.contact.primaryPhoneHref}
                  className="inline-flex items-center gap-2 border border-herbal-gold/45 bg-forest-green/60 px-6 py-3 text-sm font-medium text-warm-ivory transition-colors hover:border-herbal-gold"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Clinic</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom 7-Scene Progress Track */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center gap-2 px-4">
        <div className="flex w-full items-center gap-1.5" role="progressbar" aria-label="Introduction progress" aria-valuetext={`Scene ${displayedScene} of 7`} aria-valuenow={displayedScene} aria-valuemin={1} aria-valuemax={7}>
          {SCENES.map((scene) => {
            const passed = scene.id <= displayedScene;
            return (
              <div
                key={scene.id}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  passed ? "bg-herbal-gold" : "bg-soft-sage/20"
                }`}
              />
            );
          })}
        </div>
        <p className="text-[11px] tracking-wide text-soft-sage/70">
          Informational botanical introduction · Press Esc or Skip Intro anytime
        </p>
      </div>
    </div>
  );
}

export function IntroController({
  children,
}: {
  children: (openReplay: () => void) => React.ReactNode;
}) {
  const [showIntro, setShowIntro] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    let seen = true;
    try {
      seen = Boolean(sessionStorage.getItem(INTRO_STORAGE_KEY));
    } catch {
      // Storage unavailable (private mode etc.): skip straight to the page.
    }
    if (seen) {
      document.documentElement.removeAttribute("data-intro");
      return;
    }
    // Deferred to a frame so the server-rendered page hydrates first.
    const frameId = requestAnimationFrame(() => setShowIntro(true));
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleReplay = () => {
    setReplayCount((c) => c + 1);
    setShowIntro(true);
  };

  return (
    <>
      {showIntro && (
        <SeedToTreeIntro
          key={replayCount}
          forceOpen={replayCount > 0}
          onComplete={() => setShowIntro(false)}
        />
      )}
      {children(handleReplay)}
    </>
  );
}

export function ReplayIntroButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 border border-herbal-gold/40 bg-deep-botanical/55 px-4 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-herbal-gold backdrop-blur-md transition-all hover:border-herbal-gold hover:bg-forest-green"
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Watch Seed-to-Tree Story</span>
    </button>
  );
}
