import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

const LAST_UPDATED = "2026-12-29";

const COURSE_SLUGS = [
  "neet-physics",
  "jee-main-physics",
  "jee-advanced-physics",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/courses", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  const courseRoutes: MetadataRoute.Sitemap = COURSE_SLUGS.map((slug) => ({
    url: `${baseUrl}/courses/${slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: LAST_UPDATED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...courseRoutes,
  ];
}
