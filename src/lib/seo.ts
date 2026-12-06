import type { Metadata } from "next";
import { CLINIC_INFO } from "@/content/clinic";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://maaduraisiddha.example";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoOptions): Metadata {
  const fullTitle =
    path === "/"
      ? `${CLINIC_INFO.name} | Traditional Siddha, Ayurveda & Naturopathy in Avadi`
      : `${title} | ${CLINIC_INFO.name}`;
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "Siddha clinic in Avadi",
      "Ayurveda clinic in Avadi",
      "Naturopathy doctor in Avadi",
      "Traditional healthcare in Avadi",
      "Siddha treatment in Chennai",
      CLINIC_INFO.name,
      "Dr. D. Jayakumar",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: CLINIC_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/clinic/hero-canopy.jpg`,
          width: 1200,
          height: 630,
          alt: `${CLINIC_INFO.name} — ${CLINIC_INFO.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/images/clinic/hero-canopy.jpg`],
    },
  };
}

/**
 * Generates LocalBusiness / MedicalClinic JSON-LD using ONLY verified/supplied
 * non-fabricated details. Explicitly omits unverified aggregateRating or invented coordinates.
 */
export function getClinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC_INFO.name,
    description: CLINIC_INFO.aboutDirection,
    url: SITE_URL,
    telephone: "+91-98416-76567",
    foundingDate: "1995",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 158, N.M. Road, Behind Bhora Eye Hospital",
      addressLocality: "Avadi",
      addressRegion: "Chennai, Tamil Nadu",
      postalCode: "600054",
      addressCountry: "IN",
    },
    medicalSpecialty: [
      "Siddha Medicine",
      "Ayurveda",
      "Naturopathy",
      "ENT Care",
      "Musculoskeletal Care",
    ],
    hasMap: CLINIC_INFO.contact.directionsHref,
  };
}
