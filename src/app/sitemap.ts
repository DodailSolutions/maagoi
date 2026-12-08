import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { getCmsInsights } from "@/lib/payload";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = COMPANY.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/services/corporate-events",
    "/services/mice-management",
    "/services/destination-management",
    "/services/corporate-training",
    "/services/business-auxiliary",
    "/industries",
    "/hyderabad",
    "/portfolio",
    "/insights",
    "/contact",
    "/privacy",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") || route === "/hyderabad" ? 0.9 : 0.8,
  }));

  const insights = await getCmsInsights();
  const insightEntries: MetadataRoute.Sitemap = insights.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.frontmatter.publishedAt || now),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...insightEntries];
}
