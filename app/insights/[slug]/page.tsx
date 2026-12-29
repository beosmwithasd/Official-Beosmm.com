import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import type { ComponentPropsWithoutRef } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowRight, Calendar, Clock, HelpCircle, Tag } from "lucide-react";
import { getArticleBySlug, getPublishedArticles, getRelatedArticles } from "@/lib/cms";
import { getServiceBySlug } from "@/config/services";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import TableOfContents from "@/components/TableOfContents";
import SocialShareButtons from "@/components/SocialShareButtons";
import ArticleCard from "@/components/ArticleCard";

function extractPlainText(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractPlainText).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    const el = children as { props?: { children?: React.ReactNode } };
    return extractPlainText(el.props?.children);
  }
  return "";
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const mdxComponents = {
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => {
    const id = slugifyHeading(extractPlainText(children));
    return (
      <h2
        id={id}
        className="scroll-mt-28 font-display text-2xl sm:text-3xl font-bold text-[#050505] dark:text-white mt-10 mb-4 tracking-tight"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => {
    const id = slugifyHeading(extractPlainText(children));
    return (
      <h3
        id={id}
        className="scroll-mt-28 font-display text-xl font-bold text-[#050505] dark:text-white mt-8 mb-3"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5"
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="list-disc pl-6 space-y-2.5 text-neutral-700 dark:text-neutral-300 mb-6"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="list-decimal pl-6 space-y-2.5 text-neutral-700 dark:text-neutral-300 mb-6"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  ),
  strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-bold text-[#050505] dark:text-white" {...props}>
      {children}
    </strong>
  ),
  a: ({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isInternal = href.startsWith("/");
    if (isInternal) {
      return (
        <Link
          href={href}
          className="font-semibold text-[#E50914] dark:text-[#FF3030] underline underline-offset-4 hover:opacity-80"
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[#E50914] dark:text-[#FF3030] underline underline-offset-4 hover:opacity-80"
        {...props}
      >
        {children}
      </a>
    );
  },
  blockquote: ({ children, ...props }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="border-l-4 border-[#E50914] bg-[#F5F5F5] dark:bg-[#151515] rounded-r-xl px-5 py-4 my-6 italic text-neutral-700 dark:text-neutral-300"
      {...props}
    >
      {children}
    </blockquote>
  ),
  table: ({ children, ...props }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-7 overflow-x-auto rounded-2xl border border-neutral-200 dark:border-white/10">
      <table className="w-full text-left border-collapse text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: ComponentPropsWithoutRef<"thead">) => (
    <thead className="bg-[#F5F5F5] dark:bg-[#151515] text-[#050505] dark:text-white" {...props}>
      {children}
    </thead>
  ),
  th: ({ children, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th
      className="px-4 py-3 font-bold text-xs uppercase tracking-wider border-b border-neutral-200 dark:border-white/10"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td
      className="px-4 py-3 text-neutral-700 dark:text-neutral-300 border-b border-neutral-200/70 dark:border-white/5 align-top"
      {...props}
    >
      {children}
    </td>
  ),
  code: ({ children, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className="font-mono text-[0.875em] rounded-md bg-[#F5F5F5] dark:bg-white/10 px-1.5 py-0.5 text-[#E50914] dark:text-[#FF3030]"
      {...props}
    >
      {children}
    </code>
  ),
};

export async function generateStaticParams() {
  return getPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/insights/${params.slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle || article.title,
    description: article.metaDescription || article.description,
    path: `/insights/${article.slug}`,
    image: article.featuredImage,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article, 3);
  const targetService = article.targetServiceSlug
    ? getServiceBySlug(article.targetServiceSlug)
    : undefined;
  const articleUrl = `${siteConfig.url}/insights/${article.slug}`;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription || article.description,
    image: `${siteConfig.url}${article.featuredImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
      url: `${siteConfig.url}/about#founder`,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/beosmm-logo.png`,
      },
    },
    articleSection: article.category,
    keywords: article.tags.join(", "),
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <article className="py-10 md:py-16 px-4 md:px-6 max-w-7xl mx-auto">
        <Breadcrumbs
          items={[
            { label: "Insights", href: "/insights" },
            { label: article.category, href: `/insights?category=${encodeURIComponent(article.category)}` },
            { label: article.title },
          ]}
        />

        {/* Article Header */}
        <header className="max-w-4xl space-y-6 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/insights?category=${encodeURIComponent(article.category)}`}
              className="rounded-full bg-[#E50914] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
            >
              {article.category}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
              Published{" "}
              {new Date(article.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {article.updatedAt && article.updatedAt !== article.publishedAt && (
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                • Updated{" "}
                {new Date(article.updatedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              <Clock className="h-3.5 w-3.5 text-[#E50914]" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white leading-[1.1]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {article.description}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-neutral-200 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[#E50914]/30 bg-[#151515]">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[#050505] dark:text-white">
                  {article.author.name}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {article.author.role}
                </p>
              </div>
            </div>

            <SocialShareButtons url={articleUrl} title={article.title} />
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative aspect-[16/8] max-w-5xl rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-[#050505] mb-12">
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1024px"
            priority
          />
        </div>

        {/* Content + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 min-w-0">
            <div className="prose-beosmm">
              <MDXRemote
                source={article.content}
                components={mdxComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              />
            </div>

            {/* Tags */}
            {article.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-neutral-200 dark:border-white/10 flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-[#E50914] mr-1" />
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[#F5F5F5] dark:bg-[#151515] border border-neutral-200 dark:border-white/10 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* FAQs Section */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="mt-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E50914]">
                  <HelpCircle className="h-4 w-4" />
                  <span>Frequently Asked Questions</span>
                </div>
                <div className="space-y-4">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-2xl bg-white dark:bg-[#050505] border border-neutral-200 dark:border-white/10 p-5 space-y-2"
                    >
                      <h3 className="font-display text-base font-bold text-[#050505] dark:text-white">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Author Box */}
            <section className="mt-12 rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#151515] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative h-16 w-16 rounded-2xl overflow-hidden border border-[#E50914]/30 shrink-0 bg-[#050505]">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                  Written by
                </span>
                <h3 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                  {article.author.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  {article.author.bio || siteConfig.founder.bio}
                </p>
                <Link
                  href="/about#founder"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E50914] hover:underline pt-1"
                >
                  About Author &amp; BeOSMM <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-28 space-y-6">
              <TableOfContents items={article.tableOfContents} />

              {targetService && (
                <div className="relative overflow-hidden rounded-2xl bg-[#0F121D] border border-white/15 p-6 text-white space-y-4">
                  <Image
                    src="/images/backgrounds/cta-growth-bg.jpg"
                    alt=""
                    fill
                    className="object-cover opacity-55 pointer-events-none"
                    sizes="360px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0B0D16]/75 to-[#4A0B14]/75 pointer-events-none" />
                  <div className="relative z-10 space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-200">
                      Relevant Service
                    </span>
                    <h3 className="text-xl font-bold leading-snug">
                      {targetService.title}
                    </h3>
                    <p className="text-xs text-neutral-200 leading-relaxed">
                      {targetService.tagline}
                    </p>
                    <Link
                      href={`/services/${targetService.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-white text-[#050505] px-4 py-2.5 text-xs font-bold hover:bg-[#F5F5F5] transition-colors"
                    >
                      <span>Explore {targetService.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#E50914]" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-12 border-t border-neutral-200 dark:border-white/10 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
                Related Insights
              </h2>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E50914] hover:underline"
              >
                All Articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
