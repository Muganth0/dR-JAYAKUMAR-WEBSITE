"use client";

import dynamic from "next/dynamic";
import type { BotanicalVariant } from "./BotanicalScene";

// three.js is large and needs the browser, so the scene loads only on the client.
const BotanicalScene = dynamic(
  () => import("./BotanicalScene").then((m) => m.BotanicalScene),
  { ssr: false, loading: () => null }
);

/** Decorative, non-interactive 3D element. Carries no information. */
export function Botanical3D({
  variant,
  className = "",
}: {
  variant: BotanicalVariant;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative ${className}`}>
      <BotanicalScene variant={variant} />
    </div>
  );
}
