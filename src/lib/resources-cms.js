import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
export { RESOURCE_TOPICS } from "../data/resources-data.js";

const CONTENT_DIR = path.join(process.cwd(), "content", "resources");

function normalizeDateString(val) {
  if (!val) return "2026-12-01";
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  return String(val);
}

function calculateReadingTime(text) {
  const words = String(text || "")
    .replace(/[#*_`>\[\]()-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 210));
  return `${minutes} min read`;
}

async function fetchSanityArticles() {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || "production";
  if (!projectId) return null;

  const apiVersion = process.env.SANITY_API_VERSION || "2025-01-01";
  const query = encodeURIComponent(
    `*[_type == "resourceArticle"] | order(publishedAt desc){
      "slug": slug.current,
      title,
      topic,
      summary,
      publishedAt,
      authorName,
      authorRole,
      featured,
      relatedShopSlug,
      bodyMarkdown,
      seoKeywords
    }`
  );
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`;
  try {
    const headers = process.env.SANITY_READ_TOKEN
      ? { Authorization: `Bearer ${process.env.SANITY_READ_TOKEN}` }
      : {};
    const res = await fetch(url, { headers, next: { revalidate: 300 } });
    if (!res.ok) return null;
    const json = await res.json();
    if (!Array.isArray(json.result) || json.result.length === 0) return null;

    return json.result.map((doc) => {
      const content = doc.bodyMarkdown || doc.summary || "";
      return {
        slug: doc.slug,
        title: doc.title,
        topic: doc.topic || "AI Strategy",
        summary: doc.summary || "",
        publishedAt: normalizeDateString(doc.publishedAt),
        authorName: doc.authorName || "Axonova Advisory",
        authorRole: doc.authorRole || "AI Strategy & Governance Practice",
        featured: Boolean(doc.featured),
        relatedShopSlug: doc.relatedShopSlug || null,
        seoKeywords: doc.seoKeywords || [],
        readTime: calculateReadingTime(content),
        content,
        html: marked.parse(content),
        source: "sanity",
      };
    });
  } catch (err) {
    console.error("Sanity CMS fetch failed, falling back to MDX:", err);
    return null;
  }
}

export function getLocalMdxArticles() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const articles = files.map((filename) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, filename), "utf-8");
    const { data, content } = matter(raw);
    const slug = data.slug || filename.replace(/\.mdx?$/, "");
    return {
      slug,
      title: data.title || slug,
      topic: data.topic || "AI Strategy",
      summary: data.summary || "",
      publishedAt: normalizeDateString(data.publishedAt),
      authorName: data.authorName || "Axonova Advisory",
      authorRole: data.authorRole || "AI Strategy & Governance Practice",
      featured: Boolean(data.featured),
      relatedShopSlug: data.relatedShopSlug || null,
      seoKeywords: Array.isArray(data.seoKeywords) ? data.seoKeywords : [],
      coverVariant: data.coverVariant || "teal-grid",
      readTime: data.readTime || calculateReadingTime(content),
      content,
      html: marked.parse(content),
      source: "mdx",
    };
  });

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getAllResources() {
  const sanity = await fetchSanityArticles();
  if (sanity && sanity.length > 0) return sanity;
  return getLocalMdxArticles();
}

export async function getResourceBySlug(slug) {
  const all = await getAllResources();
  return all.find((a) => a.slug === slug) || null;
}
