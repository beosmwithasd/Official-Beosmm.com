import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { getPublishedCaseStudies } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const published = getPublishedCaseStudies();
  return buildPageMetadata({
    title: "Case Studies | Verified Growth Strategies & Results — BeOSMM",
    description:
      "Structured BeOSMM case studies documenting business challenges, marketing strategy, execution, campaign performance, measurable results, and key learnings.",
    path: "/case-studies",
    // Do not index empty case study archive until genuine published studies exist
    noIndex: published.length === 0,
  });
}

export default function CaseStudiesPage() {
  const caseStudies = getPublishedCaseStudies();

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Case Studies" }]} />
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
            BeOSMM Case Studies
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#050505] dark:text-white">
            Real Strategies. Real Results.
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Every published BeOSMM case study follows a transparent 6-part structure: Business Challenge, Marketing Strategy, Execution, Campaign Performance, Measurable Results, and Key Learnings.
          </p>
        </div>
      </div>

      {caseStudies.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group rounded-3xl p-7 card-surface flex flex-col justify-between space-y-5 shadow-card-light dark:shadow-card-dark"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                  {cs.category}
                </span>
                <h2 className="font-display text-xl font-bold text-[#050505] dark:text-white group-hover:text-[#E50914] transition-colors">
                  {cs.title}
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {cs.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E50914]">
                Read Case Study <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </section>
      ) : (
        <section className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-[#F5F5F5] dark:bg-[#151515] p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
              <FileCheck2 className="h-3.5 w-3.5" />
              Verified Publication Standard
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
              Case Studies Are Hidden Until Verified Data Is Ready.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              We strictly avoid fabricating client names, testimonials, or performance numbers. Upcoming engagements will appear here automatically once verified results and publication permissions are finalized.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "1. Business Challenge",
                desc: "Baseline bottlenecks, acquisition constraints, and commercial objectives.",
              },
              {
                title: "2. Marketing Strategy",
                desc: "Channel selection, intent segmentation, and funnel architecture.",
              },
              {
                title: "3. Execution",
                desc: "Tracking implementation, ad builds, technical SEO, and landing UX.",
              },
              {
                title: "4. Campaign Performance",
                desc: "Channel telemetry, iteration milestones, and optimization adjustments.",
              },
              {
                title: "5. Measurable Results",
                desc: "Verified before-and-after metrics tied directly to lead and revenue impact.",
              },
              {
                title: "6. Key Learnings",
                desc: "Reproducible takeaways operators can apply to similar markets.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#050505] p-5 space-y-2"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#050505] dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
