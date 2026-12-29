import { SITE_CONFIG } from "@/config/site";

export function buildCanonicalUrl(path = "/"): string {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, "");
  const trimmedPath = path.trim();

  if (!trimmedPath || trimmedPath === "/") {
    return baseUrl;
  }

  const normalizedPath = trimmedPath.startsWith("/")
    ? trimmedPath
    : `/${trimmedPath}`;

  return `${baseUrl}${normalizedPath.replace(/\/+$/, "")}`;
}
