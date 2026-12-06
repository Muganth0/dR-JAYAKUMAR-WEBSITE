export type BotanicalCategory =
  | "Leaves"
  | "Roots"
  | "Flowers"
  | "Seeds"
  | "Bark"
  | "Fruits";

export interface BotanicalEntry {
  slug: string;
  commonName: string;
  botanicalName: string;
  tamilName: string;
  plantFamily: string;
  category: BotanicalCategory;
  image: string;
  imageAlt: string;
  partsTraditionallyUsed: string[];
  traditionalContext: string;
  preparationTraditions: string;
  safetyInformation: string;
  sources: string[];
  publicationStatus: "Pending Practitioner Review";
}

export const BOTANICAL_CATEGORIES: BotanicalCategory[] = [
  "Leaves",
  "Roots",
  "Flowers",
  "Seeds",
  "Bark",
  "Fruits",
];

export const BOTANICAL_PLANTS: BotanicalEntry[] = [
  {
    slug: "tulsi-holy-basil",
    commonName: "Holy Basil (Tulsi)",
    botanicalName: "Ocimum tenuiflorum",
    tamilName: "துளசி (Thulasi)",
    plantFamily: "Lamiaceae",
    category: "Leaves",
    image: "/images/botanical/tulsi.jpg",
    imageAlt: "Fresh sunlit Tulsi (Ocimum tenuiflorum) leaves showing delicate leaf veins",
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
    image: "/images/clinic/hero-canopy.jpg",
    imageAlt: "Sunlit Neem (Azadirachta indica) canopy foliage",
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
    image: "/images/treatments/internal-formulations.jpg",
    imageAlt: "Traditional Siddha root botanicals including dried Ashwagandha roots",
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
    image: "/images/treatments/internal-formulations.jpg",
    imageAlt: "Fresh sliced golden turmeric rhizomes on natural limestone",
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
    image: "/images/botanical/tulsi.jpg",
    imageAlt: "Botanical garden study in warm natural light",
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
    image: "/images/clinic/sanctuary.jpg",
    imageAlt: "Traditional Siddha seeds and earthen apothecary vessels",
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
    image: "/images/clinic/hero-canopy.jpg",
    imageAlt: "Mature medicinal tree bark and sunlit canopy",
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
    image: "/images/therapies/vethu-steam.jpg",
    imageAlt: "Botanical fruits and traditional herbal preparation",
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

export function getPlantBySlug(slug: string): BotanicalEntry | undefined {
  return BOTANICAL_PLANTS.find((plant) => plant.slug === slug);
}
