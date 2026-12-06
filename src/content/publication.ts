/**
 * Content publication gate.
 *
 * Every botanical entry and patient experience carries an explicit status.
 * ONLY entries whose status is "Published" are ever rendered on public pages,
 * passed to generateStaticParams, included in metadata or listed in the sitemap.
 *
 * Reviewers can preview unpublished entries locally by running
 * `CONTENT_PREVIEW=true npm run dev`. Preview is hard-disabled in production
 * builds, so it can never leak unpublished content to a live deployment.
 */

export type BotanicalPublicationStatus =
  | "Draft"
  | "Pending Practitioner Review"
  | "Published";

export type ExperiencePublicationStatus =
  | "Draft"
  | "Pending Verification"
  | "Approved with Consent"
  | "Published";

export function isContentPreviewEnabled(): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.CONTENT_PREVIEW === "true"
  );
}
