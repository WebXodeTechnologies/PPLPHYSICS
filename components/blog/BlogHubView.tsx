"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, Clock, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GoldCtaButton } from "@/components/ui/GoldCtaButton";
import { cn } from "@/lib/utils";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
} from "./blog-data";

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/12 bg-white p-6 shadow-2xs transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span className="rounded-full border border-gold/60 bg-[#FFF9EB] px-3 py-0.5 text-[11px] font-extrabold text-[#8A5E00]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-navy/65">
            <Clock className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <h2 className="mt-4 text-lg font-black leading-snug text-navy transition-colors group-hover:text-[#123D88] sm:text-xl">
          <Link href={`/blog/${post.slug}`} className="focus:outline-none">
            <span className="absolute inset-0 sm:hidden" aria-hidden="true" />
            {post.title}
          </Link>
        </h2>

        <p className="mt-2.5 text-sm font-medium leading-relaxed text-navy/80">
          {post.excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-navy/10 pt-4 text-xs font-bold">
        <span className="inline-flex items-center gap-1.5 text-navy/65">
          <Calendar className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
          {post.publishedAt}
        </span>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 font-extrabold text-navy transition-colors hover:text-[#8A5E00]"
        >
          <span>Read Article</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function BlogHubView() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = useMemo(
    () => BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0],
    [],
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white text-navy">
      {/* Hero */}
      <section
        aria-labelledby="blog-heading"
        className="relative overflow-x-clip border-b border-navy/10 bg-linear-to-b from-[#FAF7EE] via-[#FFFDF7] to-white py-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#061E46_0.8px,transparent_0.8px)] opacity-[0.045] bg-size-[28px_28px]"
        />

        <Container className="relative z-10">
          <div className="mx-auto max-w-6xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/75 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-[#8A5E00]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PPL Physics Journal</span>
            </span>

            <h1
              id="blog-heading"
              className="mt-4 text-3xl font-black tracking-tight text-navy sm:text-5xl"
            >
              Notes, Strategies &amp;{" "}
              <span className="bg-linear-to-r from-navy via-[#123D88] to-gold bg-clip-text text-transparent">
                Exam Guides
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-navy/80 sm:text-base">
              Actionable Physics study notes for NEET, JEE Main, and JEE
              Advanced—written for students and parents.
            </p>

            {/* Featured Post */}
            {featuredPost && (
              <div className="mt-8 overflow-hidden rounded-3xl border border-gold/65 bg-linear-to-br from-navy via-[#0A295E] to-[#061E46] p-6 text-white shadow-lg sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                  <span className="rounded-full bg-gold px-3 py-0.5 text-[11px] font-black uppercase text-navy">
                    Featured Guide
                  </span>
                  <span className="text-gold">{featuredPost.category}</span>
                  <span className="text-white/60">·</span>
                  <span className="text-white/80">{featuredPost.readTime}</span>
                </div>

                <h2 className="mt-3 max-w-3xl text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {featuredPost.title}
                </h2>

                <p className="mt-2.5 max-w-2xl text-sm font-medium leading-relaxed text-white/85">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <GoldCtaButton href={`/blog/${featuredPost.slug}`}>
                    Read Full Guide
                  </GoldCtaButton>
                  <Link
                    href={featuredPost.relatedProgramHref}
                    className="inline-flex min-h-11 items-center rounded-xl border border-white/20 bg-white/8 px-4 py-2 text-xs font-extrabold text-white transition-colors hover:border-gold hover:text-gold sm:text-sm"
                  >
                    {featuredPost.relatedProgramLabel}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Filter Bar & Grid */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div
                role="tablist"
                aria-label="Filter articles by category"
                className="flex flex-wrap gap-1.5 rounded-2xl border border-navy/12 bg-[#FAF7EE] p-1.5"
              >
                {BLOG_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors sm:text-sm",
                        active
                          ? "bg-navy text-white shadow-2xs"
                          : "text-navy/80 hover:bg-white hover:text-navy",
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <label className="relative block w-full md:w-72">
                <span className="sr-only">Search articles</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-navy/50"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search topics or exams..."
                  className="min-h-11 w-full rounded-xl border border-navy/15 bg-[#FFFDF7] pr-4 pl-10 text-sm font-medium text-navy placeholder:text-navy/45 focus:border-navy focus:bg-white focus:outline-2 focus:outline-gold"
                />
              </label>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-navy/12 bg-[#FAF7EE] p-8 text-center">
                <p className="text-base font-extrabold text-navy">
                  No articles match that filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-3 inline-flex min-h-10 cursor-pointer items-center rounded-xl bg-navy px-4 py-2 text-xs font-extrabold text-gold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
