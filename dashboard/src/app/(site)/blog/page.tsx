import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/site/Icons";
import { JsonLd } from "@/components/site/JsonLd";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Guides to tracking your time and content on X and LinkedIn",
  description:
    "Practical guides on tracking time spent on LinkedIn and X, understanding your content consumption, and building healthier digital habits.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "BrainWeb Blog",
          url: absoluteUrl("/blog"),
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.date,
          })),
        }}
      />
      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Blog</p>
          <h1>Notes on attention, feeds and digital habits</h1>
          <p>Practical guides to understanding how you spend your time on X and LinkedIn — and what you consume while you’re there.</p>
        </div>
      </header>
      <section className="post-list" aria-label="Articles">
        <div className="container">
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="post-card">
                <Link href={`/blog/${post.slug}`}>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <div>
                    <h2>{post.title}</h2>
                    <p>{post.description}</p>
                  </div>
                  <Icon name="arrowRight" size={18} className="post-arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
