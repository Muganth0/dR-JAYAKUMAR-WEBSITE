import {
  BOTANICAL_CATEGORY_PHOTOS,
  type BotanicalCategory,
} from "@/content/plants";

export function CategoryPhoto({
  category,
  theme = "dark",
}: {
  category: BotanicalCategory;
  theme?: "dark" | "light";
}) {
  const photo = BOTANICAL_CATEGORY_PHOTOS[category];
  const isDark = theme === "dark";

  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden bg-deep-botanical ${
        isDark ? "" : "shadow-[0_16px_40px_rgba(18,61,42,0.12)]"
      }`}
    >
      <div
        role="img"
        aria-label={photo.alt}
        className="z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035]"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${photo.src})`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-3 z-20 border border-herbal-gold/45"
        aria-hidden="true"
      />
      <span
        className="absolute right-7 bottom-7 z-20 font-serif text-lg italic tracking-wide text-champagne [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]"
        aria-hidden="true"
      >
        {category}
      </span>
    </div>
  );
}
