"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import type { TableOfContentsItem } from "@/lib/cms/types";

interface TableOfContentsProps {
  items: TableOfContentsItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "");

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0.1 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-5 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#050505] dark:text-white">
        <List className="h-4 w-4 text-[#E50914]" />
        <span>Table of Contents</span>
      </div>
      <nav aria-label="Table of contents">
        <ul className="space-y-2 text-xs">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${item.id}`}
                  className={`block py-1 transition-colors leading-snug ${
                    active
                      ? "font-bold text-[#E50914] dark:text-[#FF3030]"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-[#050505] dark:hover:text-white"
                  }`}
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
