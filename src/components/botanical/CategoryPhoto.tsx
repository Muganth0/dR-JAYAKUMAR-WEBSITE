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
      className={`relative overflow-hidden bg-deep-botanical ${
        isDark ? "" : "shadow-[0_16px_40px_rgba(18,61,42,0.12)]"
      }`}
      style={{ height: "clamp(360px, 42vw, 500px)" }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className="absolute inset-0 z-0 block object-cover"
        style={{ width: "100%", height: "100%", maxWidth: "none" }}
      />
      <div
        className="pointer-events-none absolute inset-3 z-20 border border-herbal-gold/45"
        aria-hidden="true"
      />
      <span
        className="absolute right-7 bottom-7 z-20 font-serif text-lg italic tracking-wide text-champagne"
        aria-hidden="true"
      >
        {category}
      </span>
    </div>
  );
}

