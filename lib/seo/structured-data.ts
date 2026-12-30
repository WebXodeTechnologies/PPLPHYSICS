import { CONTACT_INFO, SITE_CONFIG } from "@/config/site";
import type { BlogArticleMeta } from "@/types";
import { buildCanonicalUrl } from "./canonical";

function getBaseUrl(): string {
  return SITE_CONFIG.url.replace(/\/+$/, "");
}

export function getOrganizationSchema() {
  const baseUrl = getBaseUrl();
  const sameAs = Object.values(SITE_CONFIG.socials).filter(
    (url): url is string => Boolean(url && url.trim().length > 0),
  );

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${baseUrl}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.legalBrandName,
    slogan: SITE_CONFIG.tagline,
    url: baseUrl,
    logo: buildCanonicalUrl(SITE_CONFIG.logoPath),
    ...(CONTACT_INFO.email ? { email: CONTACT_INFO.email } : {}),
    ...(CONTACT_INFO.phone
      ? { telephone: CONTACT_INFO.phone.replace(/\s+/g, "") }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nallipalayam",
      addressLocality: "Namakkal",
      addressRegion: "Tamil Nadu",
      postalCode: "637003",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Namakkal" },
      { "@type": "Country", name: "India" },
    ],
    description:
      "Specialized Physics coaching platform for NEET, JEE Main and JEE Advanced aspirants led by Lakshman Reddy (PPL Sir).",
    founder: {
      "@id": `${baseUrl}/#founder`,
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
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#founder`,
    name: SITE_CONFIG.founderName,
    alternateName: SITE_CONFIG.founderAlias,
    jobTitle: "Founder & Physics Educator",
    worksFor: {
      "@id": `${baseUrl}/#organization`,
    },
    knowsAbout: [
      "Physics Education",
      "NEET Preparation",
      "JEE Main Preparation",
      "JEE Advanced Preparation",
    ],
  };
}

export function getWebSiteSchema() {
  const baseUrl = getBaseUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    name: SITE_CONFIG.name,
    url: baseUrl,
    publisher: {
      "@id": `${baseUrl}/#organization`,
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
  const baseUrl = getBaseUrl();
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
      "@id": `${baseUrl}/#organization`,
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
