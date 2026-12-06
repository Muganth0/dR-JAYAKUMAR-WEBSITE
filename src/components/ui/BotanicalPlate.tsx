import React from "react";
import type { BotanicalCategory } from "@/content/plants";

/**
 * Engraving-style botanical plate used wherever no verified, subject-specific
 * photograph exists. It is a generic illustration of a plant PART, never a
 * depiction of a specific species, so it cannot misrepresent a plant.
 */
export type PlateVariant = BotanicalCategory | "Rehabilitation";

interface BotanicalPlateProps {
  variant: PlateVariant;
  label?: string;
  tone?: "ivory" | "forest";
  className?: string;
}

const STROKE = { ivory: "#315B3D", forest: "#D7B978" };

function Motif({ variant, stroke }: { variant: PlateVariant; stroke: string }) {
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (variant) {
    case "Leaves":
      return (
        <g {...common}>
          <path d="M100 250 C100 190 102 130 100 50" />
          <path d="M100 170 C70 160 52 132 58 106 C84 112 98 140 100 170 Z" />
          <path d="M100 140 C130 130 148 102 142 76 C116 82 102 110 100 140 Z" />
          <path d="M100 100 C80 88 72 66 78 48 C94 56 100 78 100 100 Z" />
          <path d="M100 200 C128 192 146 168 142 146 C118 150 104 176 100 200 Z" />
          <path d="M100 170 L66 116 M100 140 L134 86 M100 100 L82 58 M100 200 L136 154" strokeWidth={0.8} />
        </g>
      );
    case "Roots":
      return (
        <g {...common}>
          <path d="M60 80 C90 74 110 74 140 80" />
          <path d="M100 30 C96 50 104 62 100 78" />
          <path d="M100 30 C88 40 80 40 72 34 M100 30 C112 40 120 40 128 34" />
          <path d="M100 80 C98 120 106 150 98 200 C96 214 100 230 96 250" />
          <path d="M100 110 C82 126 70 150 60 186 M100 120 C120 138 132 160 140 196" />
          <path d="M98 160 C86 176 82 198 74 222 M102 170 C114 186 118 206 126 232" strokeWidth={0.9} />
          <path d="M60 186 C54 200 56 212 50 226 M140 196 C146 210 144 220 150 234" strokeWidth={0.7} />
        </g>
      );
    case "Flowers":
      return (
        <g {...common}>
          <path d="M100 250 C98 200 104 160 100 128" />
          <path d="M100 200 C80 194 68 178 70 164 C88 166 98 182 100 200 Z" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg} 100 92)`}
              d="M100 92 C88 70 90 46 100 34 C110 46 112 70 100 92 Z"
            />
          ))}
          <circle cx="100" cy="92" r="7" />
          <path d="M100 92 L100 60 M100 92 L120 72" strokeWidth={0.7} />
        </g>
      );
    case "Seeds":
      return (
        <g {...common}>
          {[
            [70, 90, -20],
            [118, 76, 15],
            [96, 136, 5],
            [140, 140, 30],
            [62, 160, -35],
            [104, 200, -10],
          ].map(([x, y, r]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M0 -18 C12 -8 12 10 0 18 C-12 10 -12 -8 0 -18 Z" />
              <path d="M0 -14 L0 14" strokeWidth={0.7} />
            </g>
          ))}
        </g>
      );
    case "Bark":
      return (
        <g {...common}>
          <path d="M62 30 C66 100 58 170 64 250 M138 30 C134 100 142 170 136 250" />
          <path d="M80 40 C84 80 76 110 82 150 C86 180 80 210 84 240" strokeWidth={0.9} />
          <path d="M100 34 C96 70 104 100 98 136 C94 170 102 200 98 246" strokeWidth={0.9} />
          <path d="M120 40 C116 76 124 112 118 150 C114 186 122 214 118 244" strokeWidth={0.9} />
          <ellipse cx="104" cy="170" rx="9" ry="14" strokeWidth={0.8} />
          <path d="M66 96 L78 92 M122 120 L134 116 M70 200 L80 196" strokeWidth={0.7} />
        </g>
      );
    case "Fruits":
      return (
        <g {...common}>
          <path d="M40 70 C80 60 120 62 160 74" />
          <path d="M76 64 C78 84 74 96 76 106 M124 66 C122 90 126 106 124 120" />
          <circle cx="76" cy="132" r="26" />
          <circle cx="124" cy="146" r="26" />
          <path d="M76 106 C70 120 70 144 76 158 M76 106 C82 120 82 144 76 158" strokeWidth={0.7} />
          <path d="M124 120 C118 134 118 158 124 172 M124 120 C130 134 130 158 124 172" strokeWidth={0.7} />
          <path d="M140 72 C150 58 166 54 176 60 C168 72 152 76 140 72 Z" />
        </g>
      );
    case "Rehabilitation":
    default:
      return (
        <g {...common}>
          <circle cx="100" cy="140" r="84" strokeWidth={0.8} />
          <circle cx="100" cy="140" r="58" strokeWidth={0.8} />
          <path d="M100 56 L100 224 M16 140 L184 140" strokeWidth={0.6} />
          <path d="M100 196 C100 160 100 120 100 86" />
          <path d="M100 150 C80 142 70 122 74 106 C92 110 100 130 100 150 Z" />
          <path d="M100 124 C120 116 130 96 126 80 C108 84 100 104 100 124 Z" />
        </g>
      );
  }
}

export function BotanicalPlate({
  variant,
  label,
  tone = "ivory",
  className = "",
}: BotanicalPlateProps) {
  const isForest = tone === "forest";
  const stroke = STROKE[tone];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
        isForest ? "bg-forest-green" : "bg-paper"
      } ${className}`}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-3 border ${
          isForest ? "border-herbal-gold/25" : "border-herbal-green/20"
        }`}
      />
      <svg viewBox="0 0 200 280" className="h-[78%] w-auto">
        <Motif variant={variant} stroke={stroke} />
      </svg>
      {label && (
        <span
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 font-serif text-sm italic tracking-wide ${
            isForest ? "text-herbal-gold/80" : "text-herbal-green/80"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
