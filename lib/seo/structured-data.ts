import { SITE_CONFIG } from "@/config/site";
import type { BlogArticleMeta } from "@/types";
import { buildCanonicalUrl } from "./canonical";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.legalBrandName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.url,
    logo: buildCanonicalUrl(SITE_CONFIG.logoPath),
    description:
      "Specialized Physics coaching platform for NEET, JEE Main and JEE Advanced aspirants led by Lakshman Reddy (PPL Sir).",
    founder: {
      "@id": `${SITE_CONFIG.url}/#founder`,
    },
    knowsAbout: [
      "NEET Physics",
      "JEE Main Physics",
      "JEE Advanced Physics",
      "Conceptual Physics Problem Solving",
    ],
  };
}

export function getFounderSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_CONFIG.url}/#founder`,
    name: SITE_CONFIG.founderName,
    alternateName: SITE_CONFIG.founderAlias,
    jobTitle: "Founder & Physics Educator",
    worksFor: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    knowsAbout: [
      "Physics Education",
      "NEET Physics Preparation",
      "JEE Main Physics Preparation",
      "JEE Advanced Physics Preparation",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function getBlogArticleSchema(article: BlogArticleMeta) {
  const articleUrl = buildCanonicalUrl(`/blog/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    url: articleUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    ...(article.author
      ? {
          author: {
            "@type": "Person",
            name: article.author,
          },
        }
      : {}),
    ...(article.featuredImage
      ? {
          image: article.featuredImage.startsWith("http")
            ? article.featuredImage
            : buildCanonicalUrl(article.featuredImage),
        }
      : {}),
  };
}
