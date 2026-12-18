import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { TREATMENT_CATEGORIES } from "@/content/treatments";
import { BOTANICAL_PLANTS } from "@/content/plants";
import { PATIENT_EXPERIENCES } from "@/content/testimonials";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];

  const lastModified = new Date();

  // Use the raw data filtered on "Published" only (never preview mode), so
  // the sitemap can never list unpublished content.
  const publishedPlants = BOTANICAL_PLANTS.filter(
    (plant) => plant.publicationStatus === "Published"
  );
  const hasPublishedExperiences = PATIENT_EXPERIENCES.some(
    (exp) => exp.status === "Published" && exp.approvedQuote.trim()
  );

  const staticRoutes = [
    "",
    "/about",
    "/treatments",
    "/natures-pharmacy",
    "/therapies",
    ...(hasPublishedExperiences ? ["/patient-experiences"] : []),
    "/faq",
    "/contact",
    "/book",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const treatmentRoutes = TREATMENT_CATEGORIES.map((item) => ({
    url: `${SITE_URL}/treatments/${item.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const plantRoutes = publishedPlants.map((plant) => ({
    url: `${SITE_URL}/natures-pharmacy/${plant.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...treatmentRoutes, ...plantRoutes];
}
