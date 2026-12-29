import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type {
  Article,
  ArticleCategory,
  ArticleFrontmatter,
  CaseStudy,
  TableOfContentsItem,
} from "./types";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const CASE_STUDIES_DIR = path.join(process.cwd(), "content", "case-studies");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string): TableOfContentsItem[] {
  const lines = markdown.split("\n");
  const toc: TableOfContentsItem[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const h2 = /^##\s+(.+)$/.exec(line);
    if (h2) {
      const title = h2[1].trim();
      toc.push({ id: slugifyHeading(title), title, level: 2 });
      continue;
    }
    const h3 = /^###\s+(.+)$/.exec(line);
    if (h3) {
      const title = h3[1].trim();
      toc.push({ id: slugifyHeading(title), title, level: 3 });
    }
  }
  return toc;
}

function parseArticleFile(fileName: string): Article | null {
  const fullPath = path.join(ARTICLES_DIR, fileName);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  const frontmatter = data as ArticleFrontmatter;

  const computedReadTime = frontmatter.readingTime || readingTime(content).text;
  const slug = frontmatter.slug || fileName.replace(/\.mdx?$/, "");

  return {
    ...frontmatter,
    slug,
    readingTime: computedReadTime,
    content,
    tableOfContents: extractHeadings(content),
  };
}

export function getAllArticles(includeDrafts = false): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const articles = files
    .map(parseArticleFile)
    .filter((a): a is Article => a !== null)
    .filter((a) => includeDrafts || a.status === "published");

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPublishedArticles(): Article[] {
  return getAllArticles(false);
}

export function getArticleBySlug(slug: string, includeDrafts = false): Article | null {
  const articles = getAllArticles(includeDrafts);
  return articles.find((a) => a.slug === slug) || null;
}

export function getArticlesByCategory(category: ArticleCategory): Article[] {
  return getPublishedArticles().filter((a) => a.category === category);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const all = getPublishedArticles().filter((a) => a.slug !== article.slug);

  if (article.relatedSlugs && article.relatedSlugs.length > 0) {
    const explicit = article.relatedSlugs
      .map((slug) => all.find((a) => a.slug === slug))
      .filter((a): a is Article => Boolean(a));
    if (explicit.length >= limit) return explicit.slice(0, limit);
    const remaining = all.filter((a) => !explicit.some((e) => e.slug === a.slug));
    return [...explicit, ...remaining].slice(0, limit);
  }

  const sameCategory = all.filter((a) => a.category === article.category);
  const others = all.filter((a) => a.category !== article.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPublishedCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(CASE_STUDIES_DIR)) return [];
  const files = fs
    .readdirSync(CASE_STUDIES_DIR)
    .filter((f) => f.endsWith(".json"));

  const items = files
    .map((file) => {
      try {
        const raw = fs.readFileSync(path.join(CASE_STUDIES_DIR, file), "utf-8");
        return JSON.parse(raw) as CaseStudy;
      } catch {
        return null;
      }
    })
    .filter((c): c is CaseStudy => c !== null && c.status === "published");

  return items;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  return getPublishedCaseStudies().find((c) => c.slug === slug) || null;
}
