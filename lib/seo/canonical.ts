import { SITE_CONFIG } from "@/config/site";

export function buildCanonicalUrl(path = "/"): string {
  const normalizedPath =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.url}${normalizedPath}`;
}
