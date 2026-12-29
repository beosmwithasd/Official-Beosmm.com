"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import type { Article, ArticleCategory } from "@/lib/cms/types";
import ArticleCard from "@/components/ArticleCard";

interface InsightsExplorerProps {
  articles: Article[];
  initialCategory?: string;
  initialQuery?: string;
  syncUrlParams?: boolean;
  limit?: number;
  showViewAll?: boolean;
}

const categories: Array<"All" | ArticleCategory> = [
  "All",
  "Digital Marketing",
  "Artificial Intelligence",
  "Technology",
  "Career & Skills",
  "Personal Growth",
];

export default function InsightsExplorer({
  articles,
  initialCategory = "All",
  initialQuery = "",
  syncUrlParams = false,
  limit,
  showViewAll = false,
}: InsightsExplorerProps) {
  const searchParams = useSearchParams();
  const validInitial = categories.includes(initialCategory as "All" | ArticleCategory)
    ? (initialCategory as "All" | ArticleCategory)
    : "All";

  const [selectedCategory, setSelectedCategory] = useState<"All" | ArticleCategory>(validInitial);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useEffect(() => {
    if (!syncUrlParams) return;
    const urlCat = searchParams.get("category");
    const urlQuery = searchParams.get("q");
    if (urlCat && categories.includes(urlCat as "All" | ArticleCategory)) {
      setSelectedCategory(urlCat as "All" | ArticleCategory);
    }
    if (urlQuery !== null) {
      setSearchQuery(urlQuery);
    }
  }, [syncUrlParams, searchParams]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = articles.filter((a) => {
      const catMatch = selectedCategory === "All" || a.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.category.toLowerCase().includes(q)
      );
    });
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [articles, selectedCategory, searchQuery, limit]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#E50914] text-white shadow-red-glow"
                    : "bg-[#F5F5F5] dark:bg-[#151515] border border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:border-[#E50914]/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="h-4 w-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles, topics, tags..."
            aria-label="Search articles"
            className="w-full rounded-xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] pl-10 pr-4 py-2.5 text-sm text-[#050505] dark:text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E50914]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-10 text-center space-y-2">
          <p className="text-base font-bold text-[#050505] dark:text-white">
            No matching articles found
          </p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Try clearing your search filter or switching to another topic category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#E50914] hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      {showViewAll && (
        <div className="flex justify-center pt-2">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 dark:border-white/20 bg-white dark:bg-[#151515] px-6 py-3 text-sm font-semibold text-[#050505] dark:text-white hover:border-[#E50914] hover:text-[#E50914] transition-colors"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
