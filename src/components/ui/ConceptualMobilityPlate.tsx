export function ConceptualMobilityPlate() {
  return (
    <div
      role="img"
      aria-label="Conceptual botanical illustration representing integrated mobility care"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-deep-botanical"
    >
      <div className="absolute inset-4 border border-herbal-gold/30 sm:inset-6" aria-hidden="true" />
      <svg
        viewBox="0 0 320 320"
        className="relative h-[58%] w-auto text-herbal-gold sm:h-[62%]"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="120" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
        <circle cx="160" cy="160" r="78" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
        <path d="M40 160H280M160 40V280" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.9" />
        <path
          d="M160 226V104M160 166c-26-7-46-27-46-54 26 4 46 25 46 54ZM160 142c6-33 25-55 54-62 5 30-13 54-54 62Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

