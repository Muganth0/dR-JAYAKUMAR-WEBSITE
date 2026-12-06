export interface TreatmentCategory {
  slug: string;
  code: "A" | "B" | "C" | "D";
  title: string;
  shortTitle: string;
  tagline: string;
  overview: string;
  focusAreas: string[];
  traditionalApproach: string[];
  image: string;
  imageAlt: string;
  relatedTherapyHref?: string;
  guidanceNote: string;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    slug: "bone-joint-musculoskeletal-care",
    code: "A",
    title: "Bone, Joint & Musculoskeletal Care",
    shortTitle: "Bone & Joint Care",
    tagline: "Traditional structural support for joints, spine, and mobility",
    overview:
      "Traditional Siddha and musculoskeletal care approaches focused on supporting joint comfort, structural recovery, and functional mobility.",
    focusAreas: [
      "Shoulder dislocations, fracture-related care and ligament injuries.",
      "Cervical spondylosis, lower back pain and sciatica.",
      "Osteoarthritis, knee joint pain and mobility restoration/support.",
    ],
    traditionalApproach: [
      "Individualized assessment guided by traditional Siddha and Ayurvedic principles.",
      "Integration with external medicated oil applications (Thokkanam) and physical rehabilitation support where appropriate.",
      "Lifestyle and posture guidance tailored to each individual's daily routine.",
    ],
    image: "/images/therapies/thokkanam-oil.jpg",
    imageAlt:
      "Warm herbal medicated oil in an artisanal brass bowl with neem leaves for musculoskeletal care",
    relatedTherapyHref: "/therapies#thokkanam",
    guidanceNote:
      "Acute fractures, severe trauma, or emergency orthopedic conditions require immediate hospital and emergency medical evaluation.",
  },
  {
    slug: "ent-respiratory-wellness",
    code: "B",
    title: "ENT & Respiratory Wellness",
    shortTitle: "ENT & Respiratory",
    tagline: "Gentle herbal & steam traditions for sinus, throat, and breathing comfort",
    overview:
      "Traditional Siddha and naturopathic support addressing recurring sinus, headache, throat, and upper respiratory wellness concerns.",
    focusAreas: [
      "Chronic sinusitis, migraine and recurring headaches.",
      "Allergic rhinitis, persistent cold, cough and throat irritation.",
      "Respiratory wellness support.",
    ],
    traditionalApproach: [
      "Herbal steam inhalation traditions (Vethu) alongside internal traditional formulations.",
      "Attention to seasonal triggers, dietary balance, and breathing hygiene.",
      "Calm, individualized care without rushed one-size-fits-all protocols.",
    ],
    image: "/images/therapies/vethu-steam.jpg",
    imageAlt:
      "Traditional herbal steam vessel with fresh aromatic tulsi and eucalyptus leaves",
    relatedTherapyHref: "/therapies#vethu",
    guidanceNote:
      "Severe breathing difficulty, high fever, or acute respiratory distress requires immediate emergency hospital care.",
  },
  {
    slug: "external-therapies-physiotherapy-support",
    code: "C",
    title: "External Therapies & Physiotherapy Support",
    shortTitle: "External Therapies",
    tagline: "Time-honored Siddha external applications and physical rehabilitation",
    overview:
      "Classical non-invasive external therapies such as Thokkanam and Vethu paired with supportive pain-management and physical rehabilitation guidance.",
    focusAreas: [
      "Therapeutic medicated oil massage (Thokkanam).",
      "Herbal steam bath (Vethu).",
      "Integrated pain-management and physical rehabilitation support.",
    ],
    traditionalApproach: [
      "Warm, herb-infused oils applied using classical Siddha manual techniques.",
      "Herbal steam therapies intended to encourage muscular relaxation and peripheral warmth.",
      "Coordinated mobility guidance supporting steady, sustainable comfort.",
    ],
    image: "/images/clinic/sanctuary.jpg",
    imageAlt:
      "Serene Siddha apothecary sanctuary prepared for external therapies and rehabilitation support",
    relatedTherapyHref: "/therapies",
    guidanceNote:
      "Suitability for external therapies is determined individually by the practitioner after reviewing the visitor's condition.",
  },
  {
    slug: "siddha-naturopathy-internal-medicine",
    code: "D",
    title: "Siddha & Naturopathy Internal Medicine",
    shortTitle: "Internal Medicine",
    tagline: "Classical herbal formulations and natural digestive lifestyle balance",
    overview:
      "Traditional Siddha internal preparations alongside naturopathic diet and lifestyle principles aimed at digestive, metabolic, and systemic harmony.",
    focusAreas: [
      "Traditional formulations such as Chooranam, Legiyam and Thylam.",
      "Diet and natural lifestyle modifications for digestive and metabolic wellness.",
    ],
    traditionalApproach: [
      "Respect for classical Siddha preparations sourced from roots, leaves, bark, flowers, seeds, and fruits.",
      "Practical dietary guidance aligned with constitution, season, and digestive strength.",
      "Educational transparency—every formulation is dispensed only after individual clinical assessment.",
    ],
    image: "/images/treatments/internal-formulations.jpg",
    imageAlt:
      "Traditional Siddha internal formulations, turmeric rhizomes, dried roots, and amber oil bottles",
    relatedTherapyHref: "/natures-pharmacy",
    guidanceNote:
      "Traditional formulations are not substitutes for emergency care, surgery, or necessary hospital treatment.",
  },
];

export function getTreatmentBySlug(slug: string): TreatmentCategory | undefined {
  return TREATMENT_CATEGORIES.find((item) => item.slug === slug);
}
