import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Cpu, Layers, Sparkles, Terminal, Zap } from "lucide-react";
import { getArticlesByCategory } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata = buildPageMetadata({
  title: "AI & Technology Hub | AI Tools, Automation & Web Engineering",
  description:
    "Stay ahead of what's next with BeOSMM's practical coverage of AI tools, AI automation, AI for marketing, technology guides, and productivity systems.",
  path: "/ai-technology",
});

const tracks = [
  { title: "AI Tools", icon: Sparkles, desc: "Evaluated tools for writing, analytics, creative iteration, and research." },
  { title: "AI Automation", icon: Zap, desc: "Multi-step workflows connecting forms, briefs, reporting, and operations." },
  { title: "AI for Marketing", icon: Bot, desc: "Practical prompt pipelines for search clustering, ad copy, and SEO." },
  { title: "Technology Guides", icon: Terminal, desc: "Modern web stacks, Next.js App Router performance, and schema architecture." },
  { title: "Productivity Tools", icon: Layers, desc: "Clean digital operating systems that eliminate repetitive friction." },
  { title: "Tech Insights", icon: Cpu, desc: "Shifts across AEO, GEO, analytics privacy, and modern growth engineering." },
];

export default function AiTechnologyPage() {
  const aiArticles = getArticlesByCategory("Artificial Intelligence");
  const techArticles = getArticlesByCategory("Technology");
  const combined = [...aiArticles, ...techArticles];

  return (
    <div className="py-12 md:py-16 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <div>
        <Breadcrumbs items={[{ label: "AI & Technology" }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E50914]">
              AI &amp; Tech Stream
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">
              Stay Ahead of What&apos;s Next.
            </h1>
            <p className="text-base font-normal text-slate-600 dark:text-slate-300 leading-relaxed">
              Practical guides on applied AI, marketing automation, fast web engineering, and tools that create real leverage without hype.
            </p>
          </div>
          <div className="lg:col-span-5 relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-card-light dark:shadow-card-dark bg-slate-900">
            <Image
              src="/images/articles/ai-workflows.jpg"
              alt="Connected AI workflow automation nodes"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
          </div>
        </div>
      </div>

      <section id="technology" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tracks.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.title} className="rounded-2xl p-6 card-surface space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#050505] dark:text-white">
                {t.title}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t.desc}
              </p>
            </div>
          );
        })}
      </section>

      <section className="space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#050505] dark:text-white">
            Latest AI &amp; Technology Guides
          </h2>
          <Link href="/insights" className="inline-flex items-center gap-1 text-sm font-semibold text-[#E50914] hover:underline">
            All Insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {combined.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <CtaBanner
        headline="Build Fast, Automated Digital Systems."
        description="Partner with BeOSMM for conversion-focused Next.js websites, clean analytics pipelines, and scalable acquisition systems."
        ctaText="Explore Website Development"
        ctaHref="/services/website-development"
      />
    </div>
  );
}
