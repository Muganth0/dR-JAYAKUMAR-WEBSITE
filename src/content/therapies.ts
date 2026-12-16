export interface TherapyItem {
  id: string;
  name: string;
  tamilContext: string;
  subtitle: string;
  description: string;
  keyAspects: string[];
  /** Null when no photograph genuinely depicts this therapy. */
  image: string | null;
  imageAlt: string;
}

export const THERAPIES: TherapyItem[] = [
  {
    id: "thokkanam",
    name: "Thokkanam",
    tamilContext: "தொக்கணம் — Therapeutic Medicated Oil Massage",
    subtitle: "Classical Siddha physical manipulation & medicated oil application",
    description:
      "Thokkanam is a traditional Siddha external therapy utilizing specific manual techniques with warm, herb-infused medicated oils (Thylam) tailored to muscular, joint, and nerve comfort.",
    keyAspects: [
      "Performed with traditional herbal oils selected for the individual's needs.",
      "Supports musculoskeletal comfort, joint suppleness, and relaxation.",
      "Often paired with structured physical rehabilitation guidance.",
    ],
    image: "/images/therapies/thokkanam-oil.jpg",
    imageAlt:
      "Artisanal hammered brass bowl filled with warm herbal oil for Thokkanam therapy",
  },
  {
    id: "vethu",
    name: "Vethu",
    tamilContext: "வேது — Herbal Steam Bath & Inhalation",
    subtitle: "Aromatic botanical vapour therapy for respiratory & muscular ease",
    description:
      "Vethu uses gentle steam infused with carefully chosen medicinal leaves and roots to encourage warmth, ease stiffness, and support upper respiratory and sinus comfort.",
    keyAspects: [
      "Controlled herbal steam derived from traditional botanical infusions.",
      "Commonly integrated into ENT, sinus, and musculoskeletal care plans.",
      "Supervised with calm, attentive care for comfort and safety.",
    ],
    image: "/images/therapies/vethu-steam.jpg",
    imageAlt:
      "Copper vessel releasing steam beside fresh herb sprigs on a stone surface",
  },
  {
    id: "rehabilitation",
    name: "Pain-Management & Rehabilitation Support",
    tamilContext: "Integrated Traditional & Functional Mobility Care",
    subtitle: "Guided recovery support for joints, spine, and soft-tissue strain",
    description:
      "Combining classical external Siddha applications with gentle physiotherapy support, mobility routines, and posture education for long-term everyday function.",
    keyAspects: [
      "Supportive care for cervical spondylosis, lower back discomfort, and knee stiffness.",
      "Post-injury mobility restoration support in coordination with practitioner evaluation.",
      "Respects clinical boundaries—serious acute trauma requires prompt hospital care.",
    ],
    image: "/images/therapies/rehabilitation-oil-therapy.jpg",
    imageAlt:
      "Practitioner applying warm herbal oil to a patient's forearm in a calm traditional therapy room",
  },
];

