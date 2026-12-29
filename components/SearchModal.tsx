"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, FileText, Briefcase, Calculator, FolderDown } from "lucide-react";
import type { SearchIndexItem } from "@/app/api/search/route";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchIndexItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || loaded) return;
    fetch("/api/search")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.items)) {
          setItems(data.items);
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, [isOpen, loaded]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [items, query]);

  if (!isOpen) return null;

  const getIcon = (type: SearchIndexItem["type"]) => {
    switch (type) {
      case "Service":
        return Briefcase;
      case "Tool":
        return Calculator;
      case "Resource":
        return FolderDown;
      default:
        return FileText;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm p-4 pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#151515] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200 dark:border-white/10">
          <Search className="h-5 w-5 text-[#E50914] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights, AI guides, services, calculators, templates..."
            className="w-full bg-transparent text-sm text-[#050505] dark:text-white placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 hover:text-[#050505] dark:hover:text-white transition-colors"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1">
          {!loaded ? (
            <p className="py-8 text-center text-xs text-neutral-500">Loading search index...</p>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                No matching insights, services, or tools found for &ldquo;{query}&rdquo;.
              </p>
              <Link
                href="/insights"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E50914] hover:underline"
              >
                Browse all Insights <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            results.map((item) => {
              const Icon = getIcon(item.type);
              return (
                <Link
                  key={`${item.type}-${item.href}`}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-start justify-between gap-3 rounded-xl px-3.5 py-3 hover:bg-[#F5F5F5] dark:hover:bg-white/[0.06] transition-colors group"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 rounded-lg bg-[#E50914]/10 p-2 text-[#E50914] shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#E50914]">
                          {item.type}
                        </span>
                        <span className="text-[10px] text-neutral-500">• {item.category}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#050505] dark:text-white truncate group-hover:text-[#E50914] transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-[#E50914] shrink-0 mt-2 transition-colors" />
                </Link>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#050505] text-[11px] text-neutral-500">
          <span>Tip: Press Esc to close</span>
          <span>Powered by BeOSMM Index</span>
        </div>
      </div>
    </div>
  );
}
