import type { Metadata } from "next";
import { CLINIC_INFO } from "@/content/clinic";

/**
 * Canonical production origin. It is taken ONLY from the NEXT_PUBLIC_SITE_URL
 * environment variable — no placeholder domain is ever emitted.
 *
 * When it is not configured (local development, preview deployments), the
 * site is served with `noindex`, robots.txt disallows crawling, and the
 * sitemap is empty, so nothing is indexed under a wrong address.
 */
function readSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin + url.pathname.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

export const SITE_URL: string | null = readSiteUrl();
export const IS_INDEXABLE = SITE_URL !== null;

/** Base for resolving relative metadata URLs (Open Graph images etc.). */
export const METADATA_BASE = new URL(SITE_URL ?? "http://localhost:3000");

export const DEFAULT_SOCIAL_IMAGE = {
  url: "/images/clinic/hero-canopy.jpg",
  width: 1376,
  height: 768,
  alt: "Sunlit canopy of an old banyan tree with hanging aerial roots",
};

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Force noindex for this page (e.g. placeholder or empty pages). */
  noindex?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noindex = false,
  image = DEFAULT_SOCIAL_IMAGE,
}: PageSeoOptions): Metadata {
  const fullTitle =
    path === "/"
      ? `${CLINIC_INFO.name} | Traditional Siddha, Ayurveda & Naturopathy in Avadi`
      : `${title} | ${CLINIC_INFO.name}`;
  const indexable = IS_INDEXABLE && !noindex;

  return {
    title: fullTitle,
    description,
    keywords: [
      "Siddha clinic in Avadi",
      "Ayurveda clinic in Avadi",
      "Naturopathy in Avadi",
      "Traditional healthcare in Avadi",
      "Siddha clinic Chennai",
      CLINIC_INFO.name,
      CLINIC_INFO.practitioner.name,
      ...keywords,
    ],
    alternates: SITE_URL ? { canonical: path } : undefined,
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      url: SITE_URL ? path : undefined,
      siteName: CLINIC_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/**
 * MedicalClinic JSON-LD built ONLY from supplied, non-fabricated details.
 * Deliberately omitted until verified: aggregateRating/reviews, geo
 * coordinates, opening hours, practitioner credentials and the map pin.
 */
export function getClinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC_INFO.name,
    description: CLINIC_INFO.aboutDirection,
    ...(SITE_URL ? { url: SITE_URL, image: `${SITE_URL}${DEFAULT_SOCIAL_IMAGE.url}` } : {}),
    telephone: "+91-98416-76567",
    foundingDate: String(CLINIC_INFO.establishedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 158, N.M. Road, Behind Bhora Eye Hospital",
      addressLocality: "Avadi, Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600054",
      addressCountry: "IN",
    },
    // medicalSpecialty is a fixed schema.org enumeration with no Siddha value,
    // so the traditional systems are described with knowsAbout instead.
    knowsAbout: ["Siddha medicine", "Ayurveda", "Naturopathy"],
  };
}

/** Serialise JSON-LD safely for inline <script> (prevents `</script>` breakout). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
