import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { TREATMENT_CATEGORIES } from "@/content/treatments";
import { BOTANICAL_PLANTS } from "@/content/plants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-06";

  const staticRoutes = [
    "",
    "/about",
    "/treatments",
    "/natures-pharmacy",
    "/therapies",
    "/patient-experiences",
    "/faq",
    "/contact",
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

  const plantRoutes = BOTANICAL_PLANTS.map((plant) => ({
    url: `${SITE_URL}/natures-pharmacy/${plant.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...treatmentRoutes, ...plantRoutes];
}
