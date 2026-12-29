import type { Article, ArticleCategory, CaseStudy } from "./types";

/**
 * Future Headless CMS Adapter (Sanity.io)
 *
 * Configure these environment variables when migrating from MDX to Sanity:
 * - CMS_PROVIDER=sanity
 * - NEXT_PUBLIC_SANITY_PROJECT_ID
 * - NEXT_PUBLIC_SANITY_DATASET
 * - SANITY_API_TOKEN (optional for draft previews)
 *
 * Because all pages read through `lib/cms/index.ts`, switching CMS_PROVIDER
 * will connect Sanity GROQ queries without changing page components or routes.
 */
export function isSanityConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
      process.env.NEXT_PUBLIC_SANITY_DATASET
  );
}

export const sanityQueries = {
  publishedArticles: `*[_type == "article" && status == "published"] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    description,
    "featuredImage": featuredImage.asset->url,
    "featuredImageAlt": featuredImage.alt,
    category,
    tags,
    "author": author->{name, role, "avatar": avatar.asset->url, bio},
    publishedAt,
    updatedAt,
    readingTime,
    seoTitle,
    metaDescription,
    "relatedSlugs": relatedArticles[]->slug.current,
    targetServiceSlug,
    featured,
    status,
    faqs
  }`,
  articleBySlug: `*[_type == "article" && slug.current == $slug && status == "published"][0]`,
  publishedCaseStudies: `*[_type == "caseStudy" && status == "published"] | order(_createdAt desc)`,
};

export async function fetchSanityArticles(): Promise<Article[]> {
  // Placeholder ready for @sanity/client or Sanity HTTP GROQ fetch
  // when CMS_PROVIDER === "sanity" and NEXT_PUBLIC_SANITY_PROJECT_ID is set.
  return [];
}

export async function fetchSanityArticlesByCategory(
  _category: ArticleCategory
): Promise<Article[]> {
  return [];
}

export async function fetchSanityCaseStudies(): Promise<CaseStudy[]> {
  return [];
}
