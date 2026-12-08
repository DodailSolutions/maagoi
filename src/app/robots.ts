import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Google-Extended",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: ["/", "/llms.txt"],
        disallow: ["/api/", "/admin/"],
      })),
    ],
    sitemap: `${COMPANY.domain}/sitemap.xml`,
    host: COMPANY.domain,
  };
}
