import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    {
      url: siteUrl,
      priority: 1,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${siteUrl}/about`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${siteUrl}/services`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${siteUrl}/blog`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${siteUrl}/contact`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
  ];

  return staticPages.map((page) => ({
    ...page,
    lastModified: new Date(),
  }));
}
