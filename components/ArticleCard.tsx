import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import type { Article } from "@/lib/cms/types";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  if (featured) {
    return (
      <Link
        href={`/insights/${article.slug}`}
        className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden card-surface shadow-card-light dark:shadow-card-dark"
      >
        <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto bg-[#050505] overflow-hidden">
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center rounded-full bg-[#E50914] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Featured • {article.category}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
                {formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#E50914]" />
                {article.readingTime}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white leading-tight group-hover:text-[#E50914] dark:group-hover:text-[#FF3B30] transition-colors">
              {article.title}
            </h3>

            <p className="text-sm sm:text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              {article.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-neutral-200 dark:border-white/10">
            <div className="flex flex-wrap gap-2">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[#F5F5F5] dark:bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E50914] dark:text-[#FF3030]">
              Read Guide <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden card-surface shadow-card-light dark:shadow-card-dark"
    >
      <div className="relative aspect-[16/9] bg-[#050505] overflow-hidden">
        <Image
          src={article.featuredImage}
          alt={article.featuredImageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center rounded-full bg-[#050505]/85 border border-white/15 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {article.category}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#E50914]" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#E50914]" />
              {article.readingTime}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-950 dark:text-white leading-snug group-hover:text-[#E50914] dark:group-hover:text-[#FF3B30] transition-colors line-clamp-2">
            {article.title}
          </h3>

          <p className="text-xs sm:text-sm font-normal text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
            {article.description}
          </p>
        </div>

        <div className="pt-3 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#E50914] dark:text-[#FF3030]">
          <span>Read Article</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
