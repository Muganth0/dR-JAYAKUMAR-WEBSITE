import {
  isContentPreviewEnabled,
  type ExperiencePublicationStatus,
} from "./publication";

export interface PatientExperience {
  id: string;
  /**
   * Public attribution. Must be anonymised (e.g. initials or "Visitor from Avadi")
   * unless the patient has given explicit written consent to be named.
   */
  publicAttribution: string;
  concernArea: string;
  /** Exact, patient-approved wording. Empty until supplied and verified. */
  approvedQuote: string;
  status: ExperiencePublicationStatus;
  /** Internal only — never rendered publicly. */
  internalNote: string;
}

/**
 * The clinic source document references three patient experiences. None has
 * confirmed authenticity, exact wording or consent, so all remain in
 * "Pending Verification". Patient names and health details are deliberately
 * NOT stored here; they stay in the clinic's own records until consent exists.
 */
export const PATIENT_EXPERIENCES: PatientExperience[] = [
  {
    id: "exp-001",
    publicAttribution: "Clinic visitor",
    concernArea: "ENT & respiratory care",
    approvedQuote: "",
    status: "Pending Verification",
    internalNote:
      "Source document experience #1 (sinus / headache / cold). Needs exact wording, authenticity check and written consent.",
  },
  {
    id: "exp-002",
    publicAttribution: "Clinic visitor",
    concernArea: "Bone & joint care",
    approvedQuote: "",
    status: "Pending Verification",
    internalNote:
      "Source document experience #2 (shoulder care, shared by a parent). Needs exact wording, authenticity check and written consent from the patient/guardian.",
  },
  {
    id: "exp-003",
    publicAttribution: "Clinic visitor",
    concernArea: "Bone & joint care",
    approvedQuote: "",
    status: "Pending Verification",
    internalNote:
      "Source document experience #3 (shoulder ligament). Needs exact wording, authenticity check and written consent.",
  },
];

/**
 * Only "Published" experiences with an approved quote are ever shown.
 * Local reviewer preview additionally shows "Approved with Consent" entries.
 */
export function getPublishedExperiences(): PatientExperience[] {
  const preview = isContentPreviewEnabled();
  return PATIENT_EXPERIENCES.filter(
    (exp) =>
      exp.approvedQuote.trim().length > 0 &&
      (exp.status === "Published" ||
        (preview && exp.status === "Approved with Consent"))
  );
}

export const EXPERIENCES_POLICY = {
  headline: "How patient experiences are published",
  points: [
    "Experiences appear here only after the clinic has confirmed they are genuine, the patient has approved the exact wording, and written consent to publish has been given.",
    "Names and health details are shown only with the patient's explicit permission; otherwise experiences are anonymised.",
    "Every person's health journey is different. No experience implies a typical or guaranteed outcome.",
    "This website does not collect reviews, health histories or personal details online.",
  ],
};
