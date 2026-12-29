import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, GraduationCap, LineChart, Wrench } from "lucide-react";
import { getArticlesByCategory } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Career & Skills Hub | Digital Capabilities & Income Leverage",
  description:
    "Develop high-leverage digital skills across performance marketing, technical SEO, analytics, and AI workflows.",
  path: "/career-skills",
});

const skillPillars = [
  {
    title: "Acquisition Fluency",
    icon: LineChart,
    desc: "Understand how Google Ads, Meta Ads, LinkedIn Ads, and SEO drive measurable pipeline.",
  },
  {
    title: "Analytical Rigor",
    icon: Wrench,
    desc: "Master unit economics—ROAS, ROI, CPL, CAC, LTV, and conversion diagnostics.",
  },
  {
    title: "Technical Execution",
    icon: BookOpen,
    desc: "Learn landing page UX, schema markup, tracking tags, and AI workflow automation.",
  },
  {
    title: "Independent Leverage",
    icon: GraduationCap,
    desc: "Move from task execution to strategic problem-solving tied to business outcomes.",
  },
];

export default function CareerSkillsPage() {
  const articles = getArticlesByCategory("Career & Skills");

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "Career & Skills" }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              Career &amp; Capabilities
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
              High-Leverage Digital Skills.
            </h1>
            <p className="text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              Practical roadmaps for building durable marketing, analytical, and technical capabilities that translate directly into career growth and income leverage.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-100 dark:bg-[#13151E]">
            <Image
              src="/images/articles/career-skills.jpg"
              alt="Modern digital career workstation with laptop and notebook"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {skillPillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="rounded-2xl p-6 card-surface space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                {p.title}
              </h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {p.desc}
              </p>
            </div>
          );
        })}
      </section>

      <section className="space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
            Career &amp; Skills Articles
          </h2>
          <Link href="/growth" className="inline-flex items-center gap-1 text-sm font-semibold text-[#E50914] hover:underline">
            Explore Personal Growth <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <CtaBanner
        headline="Sharpen Execution With Free Tools."
        description="Practice real acquisition math with BeOSMM's free calculators and downloadable checklists."
        ctaText="Open Free Tools"
        ctaHref="/tools"
      />
    </div>
  );
}
