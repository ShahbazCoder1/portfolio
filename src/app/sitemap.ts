import type { MetadataRoute } from "next";
import { SITE } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${SITE.url}/writing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: `${SITE.url}/stuff`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9
    }
  ];
}
