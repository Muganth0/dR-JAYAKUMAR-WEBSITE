MethodException: 
Line |
   2 |  … egoryPhoto.tsx'); $s=$s.Replace(([char]13+[char]10),[char]10); [Conso …
     |                      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot convert argument "oldChar", with value: "
", for "Replace" to type "System.Char": "Cannot convert value "
" to type "System.Char". Error: "String must be exactly one character long.""
import Image from "next/image";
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
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 640px) 72vw, 300px"
        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,22,14,0.08)_20%,rgba(5,22,14,0.22)_52%,rgba(5,22,14,0.82)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-3 border border-herbal-gold/45"
        aria-hidden="true"
      />
      <span
        className="absolute right-7 bottom-7 font-serif text-lg italic tracking-wide text-champagne"
        aria-hidden="true"
      >
        {category}
      </span>
    </div>
  );
}
