import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { BLOG_POSTS } from "@/components/blog/blog-data";
import { BlogHubView } from "@/components/blog/BlogHubView";

const BLOG_TITLE = "Physics Preparation Blog — NEET & JEE Guides";
const BLOG_DESCRIPTION =
  "Practical guides on how to prepare Physics for NEET, JEE Main, and JEE Advanced, high-weightage chapters, NCERT notes, and numerical problem-solving from PPL Physics.";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `${BLOG_TITLE} | ${SITE_CONFIG.name}`,
    description: BLOG_DESCRIPTION,
    url: `${SITE_CONFIG.url}/blog`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PPL Physics Blog — NEET & JEE Preparation Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BLOG_TITLE} | ${SITE_CONFIG.name}`,
    description: BLOG_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function BlogPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_CONFIG.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${SITE_CONFIG.url}/blog`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${SITE_CONFIG.name} Blog`,
      url: `${SITE_CONFIG.url}/blog`,
      blogPost: BLOG_POSTS.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <BlogHubView />
    </>
  );
}
