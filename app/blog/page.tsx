import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { BLOG_POSTS } from "@/components/blog/blog-data";
import { BlogHubView } from "@/components/blog/BlogHubView";

export const metadata: Metadata = {
  title: "Physics Blog & Exam Guides | NEET, JEE Main & JEE Advanced",
  description:
    "Study strategies, NCERT notes, and parent guides for NEET, JEE Main, and JEE Advanced Physics from PPL Physics.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Physics Blog & Exam Guides | ${SITE_CONFIG.name}`,
    description:
      "Study strategies, NCERT notes, and parent guides for NEET, JEE Main, and JEE Advanced Physics.",
    url: `${SITE_CONFIG.url}/blog`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    type: "website",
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
