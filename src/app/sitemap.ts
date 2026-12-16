import type { MetadataRoute } from "next";
import { COMPANY_INFO, ROYAL_SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16");

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${COMPANY_INFO.websiteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${COMPANY_INFO.websiteUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${COMPANY_INFO.websiteUrl}/portfolio`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${COMPANY_INFO.websiteUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = ROYAL_SERVICES.map((service) => ({
    url: `${COMPANY_INFO.websiteUrl}${service.href}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...coreRoutes, ...serviceRoutes];
}
