import Link from "next/link";
import { ArrowRight, Calculator, FolderDown } from "lucide-react";
import { calculatorsData } from "@/config/calculators";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Free Marketing Calculators | ROAS, ROI, CPL, CPC, CTR & CVR",
  description:
    "Free interactive marketing calculators from BeOSMM: ROAS Calculator, ROI Calculator, CPL Calculator, CPC Calculator, CTR Calculator, and Conversion Rate Calculator.",
  path: "/tools",
});

export default function ToolsHubPage() {
  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Free Tools" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            BeOSMM Free Tools Suite
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
            Tools to Work Smarter.
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Interactive marketing and growth calculators with exact formulas, worked examples, and benchmarks—built to help you model acquisition economics before scaling spend.
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculatorsData.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group rounded-3xl p-7 card-surface flex flex-col justify-between space-y-5 shadow-card-light dark:shadow-card-dark"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E50914]">
                  {tool.badge}
                </span>
                <Calculator className="h-4 w-4 text-[#E50914]" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                {tool.shortTitle}
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {tool.description}
              </p>
              <div className="rounded-xl bg-[#F5F5F5] dark:bg-[#050505] border border-neutral-200 dark:border-white/10 p-3 font-mono text-[11px] text-neutral-700 dark:text-neutral-300">
                {tool.formulaEquation}
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E50914]">
              Open Calculator <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </section>

      <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white">
            Looking for Checklists, Content Calendars &amp; Templates?
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Browse the BeOSMM Resource Library for free downloadable frameworks.
          </p>
        </div>
        <Link href="/resources" className="btn-brand shrink-0">
          <FolderDown className="h-4 w-4" />
          <span>Open Resource Library</span>
        </Link>
      </div>

      <CtaBanner />
    </div>
  );
}
