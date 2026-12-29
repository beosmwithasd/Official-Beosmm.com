"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Download, FolderDown } from "lucide-react";
import {
  resourceCategories,
  resourcesData,
  type ResourceCategory,
} from "@/config/resources";
import { tracking } from "@/lib/tracking";

export default function ResourceLibraryClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ResourceCategory>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return resourcesData;
    return resourcesData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {(["All", ...resourceCategories] as const).map((cat) => {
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((res) => (
          <article
            key={res.id}
            id={res.id}
            className="rounded-2xl p-6 card-surface flex flex-col justify-between space-y-5 shadow-card-light dark:shadow-card-dark"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                  {res.category}
                </span>
                <span className="rounded-md bg-[#F5F5F5] dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:text-neutral-300">
                  {res.format}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-xl bg-[#E50914]/10 p-2.5 text-[#E50914] shrink-0">
                  <FolderDown className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#050505] dark:text-white leading-snug">
                  {res.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {res.description}
              </p>

              <ul className="space-y-1.5 pt-1">
                {res.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={res.downloadPath}
              download={res.fileName}
              onClick={() => tracking.resourceDownload(res.id, res.category)}
              className="btn-brand w-full"
            >
              <Download className="h-4 w-4" />
              <span>Download Free Resource</span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
