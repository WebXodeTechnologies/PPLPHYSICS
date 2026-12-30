import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { JsonLd } from "@/components/common/JsonLd";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import {
  BLOG_POSTS,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/components/blog/blog-data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const fullTitle = `${post.title} | ${SITE_CONFIG.name}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: fullTitle,
      description: post.excerpt,
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${post.title} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: post.excerpt,
      images: ["/og-image.png"],
    },
  };
}

function BlogPostFallback() {
  return (
    <div className="bg-white py-16 text-navy">
      <Container>
        <div className="mx-auto max-w-4xl space-y-4 animate-pulse">
          <div className="h-6 w-32 rounded-lg bg-[#FAF7EE]" />
          <div className="h-10 w-3/4 rounded-xl bg-[#FAF7EE]" />
          <div className="h-4 w-full rounded bg-[#FAF7EE]" />
          <div className="h-4 w-5/6 rounded bg-[#FAF7EE]" />
        </div>
      </Container>
    </div>
  );
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug);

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
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `${SITE_CONFIG.url}/blog/${post.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      author: { "@type": "Organization", name: post.author },
      publisher: { "@type": "Organization", name: SITE_CONFIG.name },
      mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
  ];

  return (
    <article className="bg-white text-navy">
      <JsonLd data={structuredData} />

      <header className="border-b border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 py-1.5 text-xs font-extrabold text-navy transition-colors hover:border-gold hover:bg-[#FFF9EB]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-[#8A5E00]"
                aria-hidden="true"
              />
              <span>All Articles</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="rounded-full border border-gold/65 bg-[#FFF9EB] px-3 py-0.5 font-extrabold text-[#8A5E00]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-navy/70">
                <Calendar
                  className="h-3.5 w-3.5 text-[#8A5E00]"
                  aria-hidden="true"
                />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1 text-navy/70">
                <Clock
                  className="h-3.5 w-3.5 text-[#8A5E00]"
                  aria-hidden="true"
                />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl lg:leading-[1.15]">
              {post.title}
            </h1>

            <p className="mt-3 text-base font-medium leading-relaxed text-navy/80 sm:text-lg">
              {post.excerpt}
            </p>
          </div>
        </Container>
      </header>

      <div className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-4xl space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-black tracking-tight text-navy sm:text-2xl">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm font-medium leading-relaxed text-navy/85 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 rounded-2xl border border-navy/10 bg-[#FAF7EE] p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-bold text-navy"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="rounded-2xl border border-gold/65 bg-[#FFFDF7] p-5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8A5E00]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{section.callout.label}</span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-navy">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}

            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-gold/65 bg-linear-to-r from-navy via-[#0A295E] to-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-gold">
                  Guided Preparation
                </p>
                <h2 className="mt-1 text-xl font-black">
                  Want structured batches for this track?
                </h2>
              </div>
              <GoldCtaButton href={post.relatedProgramHref}>
                {post.relatedProgramLabel}
              </GoldCtaButton>
            </div>

            {relatedPosts.length > 0 && (
              <section className="border-t border-navy/12 pt-8">
                <h2 className="text-lg font-black text-navy sm:text-xl">
                  More From PPL Physics
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/blog/${related.slug}`}
                      className="group flex items-start justify-between gap-3 rounded-2xl border border-navy/12 bg-[#FAF7EE] p-5 transition-[border-color,background-color] hover:border-gold hover:bg-[#FFF9EB]"
                    >
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A5E00]">
                          {related.category}
                        </span>
                        <h3 className="mt-1 text-base font-black text-navy">
                          {related.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-navy transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </Container>
      </div>
    </article>
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <Suspense fallback={<BlogPostFallback />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
