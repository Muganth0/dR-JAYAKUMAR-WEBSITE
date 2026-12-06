# Clinic verification & publishing guide

Internal checklist for clinic staff and developers. Nothing in this file is shown on the public site.

## Before launch: items the clinic must confirm

| Item | Where in code | Current public behaviour |
| --- | --- | --- |
| Production domain | `NEXT_PUBLIC_SITE_URL` env var | Not set: every page is `noindex`, robots.txt blocks crawling, sitemap is empty |
| Lead practitioner qualifications & registration | `src/content/clinic.ts`, `practitioner.credentialsVerified` | Name only; no qualifications shown |
| Additional phone line +91 87545 05060 | `contact.additionalPhoneVerified` | Hidden |
| Consultation hours (Mon–Sat, Sunday) | `hours.verified` | Shown with "Please call before visiting to confirm today's timings" |
| Google Maps pin / place URL | `contact.mapPinVerified`, `mapEmbedSrc`, `directionsHref` | Address-based search link and on-request map; no coordinates |
| Rating & review count | not stored | Not shown anywhere, including structured data |
| Patient experiences (3 in source document) | `src/content/testimonials.ts` | Unpublished; patient names are not stored in the repo |
| Nature's Pharmacy plant entries (8) | `src/content/plants.ts` | All unpublished; routes return 404 and are excluded from the sitemap |
| Plant-specific photographs | `plants.ts`, `image` field | Only Tulsi has a photo; others show a generic plant-part illustration |
| Rehabilitation therapy photograph | `src/content/therapies.ts` | Illustration shown until a genuine photo is supplied |

## Publishing a botanical entry

1. Practitioner approves the text, Tamil name, safety notice and references.
2. Add a photograph of **that plant only** to `public/images/botanical/` and set `image: { src, alt }`.
3. Set `publicationStatus: "Published"`.

Statuses: `Draft` → `Pending Practitioner Review` → `Published`. Only `Published` entries reach public lists, detail pages, `generateStaticParams`, metadata and the sitemap.

## Publishing a patient experience

1. Confirm authenticity and get the patient's (or guardian's) written consent and approval of the exact wording.
2. Fill `approvedQuote`. Use an anonymised `publicAttribution` unless naming was explicitly consented to.
3. Set `status: "Published"`. (`Approved with Consent` is visible only in local preview.)

## Reviewer preview (local only)

```bash
CONTENT_PREVIEW=true npm run dev
```

Shows unpublished entries with a "Preview" watermark. Preview is disabled in production builds.
