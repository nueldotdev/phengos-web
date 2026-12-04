import type { MetadataRoute } from "next";
import { siteContent } from "@/src/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.brand.siteUrl.replace(/\/+$/, "");

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-01-01T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

