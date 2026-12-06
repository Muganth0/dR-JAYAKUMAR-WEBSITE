export interface PatientExperience {
  id: string;
  personLabel: string;
  concernArea: string;
  summary: string;
  sourceNote: string;
  verificationStatus: "Pending Authenticity & Consent Check";
}

export const PATIENT_EXPERIENCES: PatientExperience[] = [
  {
    id: "exp-kaviyarasan",
    personLabel: "Kaviyarasan",
    concernArea: "Sinus, Headache & Cold Concerns",
    summary:
      "Experience recorded in the clinic source document describing supportive traditional care for recurring sinus, headache, and cold concerns.",
    sourceNote:
      "Sourced from clinic reference document (Kaviyarasan — sinus/headache/cold concerns). Exact quoted wording awaits final clinic verification and consent confirmation.",
    verificationStatus: "Pending Authenticity & Consent Check",
  },
  {
    id: "exp-kavitha",
    personLabel: "Kavitha (for her son)",
    concernArea: "Shoulder Dislocation Care",
    summary:
      "Experience recorded in the clinic source document sharing her son's experience with traditional shoulder dislocation care at the clinic.",
    sourceNote:
      "Sourced from clinic reference document (Kavitha — shoulder dislocation care for her son). Exact quoted wording awaits final clinic verification and consent confirmation.",
    verificationStatus: "Pending Authenticity & Consent Check",
  },
  {
    id: "exp-unnamed-shoulder",
    personLabel: "Clinic Visitor (Unnamed)",
    concernArea: "Left Shoulder Ligament Injury",
    summary:
      "Experience recorded in the clinic source document detailing supportive musculoskeletal care following a left shoulder ligament injury.",
    sourceNote:
      "Sourced from clinic reference document (unnamed experience involving a left shoulder ligament injury). Exact quoted wording awaits authenticity and consent confirmation.",
    verificationStatus: "Pending Authenticity & Consent Check",
  },
];

export const EXPERIENCES_INTEGRITY_NOTICE = {
  headline: "Editorial & Clinical Integrity Notice",
  points: [
    "All patient experiences presented on this page are drawn strictly from the clinic's supplied reference material and are flagged for authenticity, exact wording, and explicit consent verification prior to public launch.",
    "Individual healthcare journeys vary widely depending on age, constitution, medical history, and adherence to guidance. No single experience implies a typical or guaranteed outcome.",
    "This website does not collect unsolicited patient medical histories online; any future published testimonials undergo manual clinic moderation and consent verification.",
  ],
};
