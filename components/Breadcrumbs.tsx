import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  darkSurface?: boolean;
}

export default function Breadcrumbs({ items, darkSurface = false }: BreadcrumbsProps) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        ...(item.href ? { item: `${siteConfig.url}${item.href}` } : {}),
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <ol
        className={`flex items-center flex-wrap gap-1.5 text-xs ${
          darkSurface ? "text-neutral-400" : "text-neutral-500 dark:text-neutral-400"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`inline-flex items-center gap-1 transition-colors ${
              darkSurface
                ? "hover:text-white"
                : "hover:text-[#050505] dark:hover:text-white"
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 opacity-50" />
              {isLast || !item.href ? (
                <span
                  className={`font-semibold truncate max-w-[220px] md:max-w-md ${
                    darkSurface ? "text-white" : "text-[#050505] dark:text-white"
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    darkSurface
                      ? "hover:text-white"
                      : "hover:text-[#050505] dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
