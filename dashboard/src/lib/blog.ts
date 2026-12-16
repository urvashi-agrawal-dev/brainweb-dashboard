import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Markdown blog. Add a post by dropping a .md file into content/blog/.
// The file name (without .md) becomes the URL slug.
//
// Front matter (between --- lines, simple `key: value` pairs):
//   title, description, date (YYYY-MM-DD), updated (optional), keywords (comma-separated)

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  keywords: string[];
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

function parseFrontMatter(source: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { data: {}, body: source };
  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
    if (key) data[key] = value;
  }
  return { data, body: source.slice(match[0].length) };
}

function readPost(slug: string): Post | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const { data, body } = parseFrontMatter(fs.readFileSync(file, "utf8"));
  const words = body.split(/\s+/).filter(Boolean).length;
  const html = (marked.parse(body, { async: false, gfm: true }) as string)
    // Wrap tables so they scroll horizontally on small screens.
    .replace(/<table>/g, '<div class="table-scroll"><table>')
    .replace(/<\/table>/g, "</table></div>")
    // External links open in a new tab.
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "",
    updated: data.updated || undefined,
    keywords: (data.keywords ?? "").split(",").map((k) => k.trim()).filter(Boolean),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readPost(file.replace(/\.md$/, "")))
    .filter((post): post is Post => post !== null)
    .map((post) => {
      const meta: PostMeta & { html?: string } = { ...post };
      delete meta.html;
      return meta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | null {
  return readPost(slug);
}

export function formatPostDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
