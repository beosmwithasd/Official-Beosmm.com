import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { calculatorsData } from "@/config/calculators";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ResourceLibraryClient from "@/components/ResourceLibraryClient";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Resource Library | Marketing Templates, Checklists & Guides — BeOSMM",
  description:
    "Download free marketing templates, 30-day content calendars, SEO checklists, Google Ads checklists, and analytics guides from BeOSMM.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Resources" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            Free Resource Library
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
            Templates, Checklists &amp; Guides.
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Practical, ready-to-use assets built for marketers, founders, and growth teams—no gated spam or fluff.
          </p>
        </div>
      </div>

      <ResourceLibraryClient />

      <section className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-7 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Interactive Calculators
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
              Need to Model Campaign Numbers?
            </h2>
          </div>
          <Link href="/tools" className="btn-brand shrink-0">
            <Calculator className="h-4 w-4" />
            <span>View All Calculators</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {calculatorsData.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#050505] p-4 flex items-center justify-between gap-3 hover:border-[#E50914] transition-colors group"
            >
              <span className="text-sm font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                {tool.shortTitle}
              </span>
              <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-[#E50914]" />
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
