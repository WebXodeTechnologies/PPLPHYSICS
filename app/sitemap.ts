import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

const LAST_UPDATED = "2026-12-10";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  return staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    lastModified: LAST_UPDATED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
