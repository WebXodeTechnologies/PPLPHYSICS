import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { buildCanonicalUrl } from "./canonical";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  image?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  image,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = buildCanonicalUrl(path);
  const resolvedImage = image
    ? image.startsWith("http")
      ? image
      : buildCanonicalUrl(image)
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors && authors.length > 0 ? { authors } : {}),
      ...(resolvedImage
        ? {
            images: [
              {
                url: resolvedImage,
                alt: title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: resolvedImage ? "summary_large_image" : "summary",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      ...(resolvedImage ? { images: [resolvedImage] } : {}),
    },
  };
}
