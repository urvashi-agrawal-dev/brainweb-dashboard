import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChromeButton } from "@/components/site/ChromeButton";
import { JsonLd } from "@/components/site/JsonLd";
import { formatPostDate, getAllPosts, getPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { FOUNDER, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    keywords: post.keywords,
  });
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getAllPosts().filter((item) => item.slug !== post.slug).slice(0, 2);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <article className="article">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            keywords: post.keywords.join(", "),
            mainEntityOfPage: url,
            url,
            image: absoluteUrl("/opengraph-image"),
            author: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.website },
            publisher: { "@type": "Organization", name: "BrainWeb", logo: { "@type": "ImageObject", url: absoluteUrl("/brainweb-logo.png") } },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ]}
      />
      <div className="container">
        <div className="article-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li aria-current="page"><span className="sr-only">{post.title}</span><span aria-hidden="true">Article</span></li>
            </ol>
          </nav>
          <header className="article-header">
            <h1>{post.title}</h1>
            <p className="post-lede">{post.description}</p>
            <p className="post-meta">
              <span>By {FOUNDER.name}</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>

          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          <aside className="article-cta" aria-labelledby="article-cta-title">
            <h2 id="article-cta-title">See your own numbers</h2>
            <p>BrainWeb tracks your active time and the content you consume on X and LinkedIn. Free, no account, and your data stays in your browser.</p>
            <ChromeButton location={`blog-${post.slug}`} />
          </aside>

          {related.length > 0 && (
            <nav className="related" aria-labelledby="related-title">
              <h2 id="related-title">Keep reading</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}`}>
                      <b>{item.title}</b>
                      <span>{item.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
