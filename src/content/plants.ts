MethodException: 
Line |
   2 |  … tent/plants.ts'); $s=$s.Replace(([char]13+[char]10),[char]10); [Conso …
     |                      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot convert argument "oldChar", with value: "
", for "Replace" to type "System.Char": "Cannot convert value "
" to type "System.Char". Error: "String must be exactly one character long.""
export type BotanicalCategory =
  | "Leaves"
  | "Roots"
  | "Flowers"
  | "Seeds"
  | "Bark"
  | "Fruits";

import {
  isContentPreviewEnabled,
  type BotanicalPublicationStatus,
} from "./publication";

export interface BotanicalImage {
  src: string;
  alt: string;
}

export interface BotanicalEntry {
  slug: string;
  commonName: string;
  botanicalName: string;
  tamilName: string;
  plantFamily: string;
  category: BotanicalCategory;
  /**
   * Dedicated photograph of THIS plant only. Leave null when no verified
   * plant-specific photograph exists: the UI then shows an illustrated
   * botanical plate instead of borrowing an unrelated clinic/therapy image.
   */
  image: BotanicalImage | null;
  partsTraditionallyUsed: string[];
  traditionalContext: string;
  preparationTraditions: string;
  safetyInformation: string;
  sources: string[];
  publicationStatus: BotanicalPublicationStatus;
}

export const BOTANICAL_CATEGORIES: BotanicalCategory[] = [
  "Leaves",
  "Roots",
  "Flowers",
  "Seeds",
  "Bark",
  "Fruits",
];

/**
 * Editorial category photographs. These illustrate a plant part, rather than
 * representing the subject of any individual plant profile.
 */
export const BOTANICAL_CATEGORY_PHOTOS: Record<
  BotanicalCategory,
  BotanicalImage
> = {
  Leaves: {
    src: "/images/botanical/categories/leaves.png",
    alt: "Tulsi leaves and delicate flower buds in a shaded garden",
  },
  Roots: {
    src: "/images/botanical/categories/roots.png",
    alt: "Fresh turmeric rhizomes resting in rich garden soil",
  },
  Flowers: {
    src: "/images/botanical/categories/flowers.png",
    alt: "A red hibiscus flower and bud against soft green foliage",
  },
  Seeds: {
    src: "/images/botanical/categories/seeds.png",
    alt: "Fenugreek seeds arranged on a weathered stone surface",
  },
  Bark: {
    src: "/images/botanical/categories/bark.png",
    alt: "Textured bark on a mature tree in a shaded grove",
  },
  Fruits: {
    src: "/images/botanical/categories/fruits.png",
    alt: "Indian gooseberries growing on a leafy branch",
  },
};

export const BOTANICAL_PLANTS: BotanicalEntry[] = [
  {
    slug: "tulsi-holy-basil",
    commonName: "Holy Basil (Tulsi)",
    botanicalName: "Ocimum tenuiflorum",
    tamilName: "துளசி (Thulasi)",
    plantFamily: "Lamiaceae",
    category: "Leaves",
    image: {
      src: "/images/botanical/tulsi.jpg",
      alt: "Backlit Tulsi (Ocimum tenuiflorum) leaves and flower buds against a dark green background",
    },
    partsTraditionallyUsed: ["Leaves", "Tender Stems"],
    traditionalContext:
      "Revered across classical South Indian Siddha and Ayurvedic heritage as an aromatic household botanical.",
    preparationTraditions:
      "Classical preparation methods and clinical applications are subject to review and confirmation by the clinic practitioner.",
    safetyInformation:
      "Provided strictly for educational botanical reference. Individual suitability must be evaluated by a qualified practitioner; not a substitute for medical advice.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "neem-veppilai",
    commonName: "Neem",
    botanicalName: "Azadirachta indica",
    tamilName: "வேம்பு (Vembu / Veppilai)",
    plantFamily: "Meliaceae",
    category: "Leaves",
    image: null,
    partsTraditionallyUsed: ["Leaves", "Bark", "Seeds"],
    traditionalContext:
      "A cornerstone evergreen tree in Tamil traditional culture, historically studied across Siddha and Ayurvedic botanical literature.",
    preparationTraditions:
      "External and traditional preparation formats require practitioner verification before publication.",
    safetyInformation:
      "Educational profile only. Do not self-prepare or self-administer; consult a qualified healthcare practitioner for individual guidance.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "ashwagandha-amukkira",
    commonName: "Winter Cherry (Ashwagandha)",
    botanicalName: "Withania somnifera",
    tamilName: "அமுக்கிரா (Amukkira)",
    plantFamily: "Solanaceae",
    category: "Roots",
    image: null,
    partsTraditionallyUsed: ["Roots"],
    traditionalContext:
      "Widely referenced in classical Siddha (Amukkira) and Ayurvedic root traditions as a valued botanical specimen.",
    preparationTraditions:
      "Classical Chooranam or Legiyam inclusion details await practitioner review prior to publication.",
    safetyInformation:
      "Educational reference only; no dosage or therapeutic claims are implied. Always seek qualified clinical evaluation.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "turmeric-manjal",
    commonName: "Turmeric",
    botanicalName: "Curcuma longa",
    tamilName: "மஞ்சள் (Manjal)",
    plantFamily: "Zingiberaceae",
    category: "Roots",
    image: null,
    partsTraditionallyUsed: ["Rhizome (Root)"],
    traditionalContext:
      "An indispensable golden rhizome in South Indian culinary and classical botanical traditions.",
    preparationTraditions:
      "Specific traditional external or internal preparation traditions are pending practitioner approval.",
    safetyInformation:
      "Educational overview only. Consult a qualified practitioner before use alongside any existing medications or health conditions.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "hibiscus-sembaruthi",
    commonName: "Shoe Flower (Red Hibiscus)",
    botanicalName: "Hibiscus rosa-sinensis",
    tamilName: "செம்பருத்தி (Sembaruthi)",
    plantFamily: "Malvaceae",
    category: "Flowers",
    image: null,
    partsTraditionallyUsed: ["Flowers", "Leaves"],
    traditionalContext:
      "Recognized in traditional Tamil botanical heritage for its vibrant blossoms used in classical oil and infusion traditions.",
    preparationTraditions:
      "Traditional oil-infusion (Thylam) and preparation notes are awaiting practitioner verification.",
    safetyInformation:
      "Presented for botanical education only and does not constitute individual medical guidance.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "fenugreek-vendhayam",
    commonName: "Fenugreek",
    botanicalName: "Trigonella foenum-graecum",
    tamilName: "வெந்தயம் (Vendhayam)",
    plantFamily: "Fabaceae",
    category: "Seeds",
    image: null,
    partsTraditionallyUsed: ["Seeds", "Leaves"],
    traditionalContext:
      "A familiar aromatic seed in South Indian kitchens and classical traditional dietary literature.",
    preparationTraditions:
      "Traditional soaking, roasting, or formulation context awaits clinic practitioner review.",
    safetyInformation:
      "Educational reference only. Individual dietary or botanical guidance should be confirmed with a qualified practitioner.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "arjuna-marutham",
    commonName: "Arjuna Tree",
    botanicalName: "Terminalia arjuna",
    tamilName: "மருதம் (Marutham)",
    plantFamily: "Combretaceae",
    category: "Bark",
    image: null,
    partsTraditionallyUsed: ["Stem Bark"],
    traditionalContext:
      "A riverine tree whose bark has been documented across classical Indian botanical texts for generations.",
    preparationTraditions:
      "Classical decoction or powder traditions are pending qualified practitioner review and reference citation.",
    safetyInformation:
      "Strictly informational; not a substitute for professional cardiovascular or medical diagnosis and care.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
  {
    slug: "amla-nellikai",
    commonName: "Indian Gooseberry (Amla)",
    botanicalName: "Phyllanthus emblica",
    tamilName: "நெல்லிக்காய் (Nellikai)",
    plantFamily: "Phyllanthaceae",
    category: "Fruits",
    image: null,
    partsTraditionallyUsed: ["Fruit"],
    traditionalContext:
      "Celebrated in Tamil Sangam and classical Siddha heritage as one of the foundational traditional fruits.",
    preparationTraditions:
      "Traditional Chooranam and Legiyam preparation notes await practitioner confirmation.",
    safetyInformation:
      "Educational botanical entry only; consult a qualified practitioner for personalized care.",
    sources: [
      "Pending practitioner bibliography & classical Siddha pharmacopoeia verification",
    ],
    publicationStatus: "Pending Practitioner Review",
  },
];

/** Short, non-therapeutic descriptions of each plant-part category. */
export const BOTANICAL_CATEGORY_NOTES: Record<BotanicalCategory, string> = {
  Leaves: "Fresh and dried foliage — the most familiar part of many plants in South Indian households and traditional texts.",
  Roots: "Roots and rhizomes gathered, cleaned and dried — among the most frequently catalogued parts in classical botanical literature.",
  Flowers: "Blossoms valued for colour, fragrance and seasonal character in Tamil botanical heritage.",
  Seeds: "Seeds that carry a plant's next generation, many familiar from everyday South Indian kitchens.",
  Bark: "The protective outer layer of mature trees, documented for generations in Indian botanical texts.",
  Fruits: "Fruits celebrated in Tamil literature and classical traditions as part of a plant's seasonal cycle.",
};

/**
 * Entries visible to the public. Only "Published" entries qualify; pending
 * entries appear only in local reviewer preview (never in production).
 */
export function getPublicPlants(): BotanicalEntry[] {
  const preview = isContentPreviewEnabled();
  return BOTANICAL_PLANTS.filter(
    (plant) => plant.publicationStatus === "Published" || preview
  );
}

export function getPublicPlantBySlug(slug: string): BotanicalEntry | undefined {
  return getPublicPlants().find((plant) => plant.slug === slug);
}
